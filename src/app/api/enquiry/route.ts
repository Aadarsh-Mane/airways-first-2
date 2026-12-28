import { NextResponse } from "next/server";
import { legalEntity } from "@/data/legal";
import { company } from "@/data/site";
import { normaliseMobile } from "@/lib/utils/phone";

/**
 * Receives every quote / contact enquiry so the mobile number is captured as a
 * lead even if the customer never sends the WhatsApp or email message.
 *
 * Delivery is configured with environment variables (set at least one):
 *   LEAD_WEBHOOK_URL   – POSTs the lead as JSON (e.g. Google Apps Script → Sheet, Zapier, a CRM)
 *   RESEND_API_KEY     – emails the lead via Resend…
 *   LEAD_EMAIL_TO      – …to this address (comma-separated for several). Defaults to company.email
 *   LEAD_EMAIL_FROM    – verified sender, e.g. "AIRWAYS FIRST <leads@airwaysfirst.com>"
 */

const SOURCES = new Set(["home-quick-quote", "request-a-quote", "service-quick-enquiry", "contact", "business-account", "investor"]);
const SUBJECT: Record<string, string> = { "business-account": "Business account request", investor: "Investor enquiry" };
const clip = (v: unknown, n = 600) => (typeof v === "string" ? v.slice(0, n).trim() : "");
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const source = clip(body.source, 40);
  const mobile = normaliseMobile(clip(body.mobile, 30));
  if (!SOURCES.has(source)) return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  if (!mobile) return NextResponse.json({ ok: false, error: "A valid mobile number is required." }, { status: 422 });

  const raw = (body.details ?? {}) as Record<string, unknown>;
  if (clip(raw.website)) return NextResponse.json({ ok: true }); // honeypot — silently drop bots
  const details: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw).slice(0, 30)) {
    const val = clip(v, k === "notes" || k === "message" ? 2000 : 300);
    if (val && k !== "website") details[clip(k, 40)] = val;
  }

  const lead = {
    receivedAt: new Date().toISOString(),
    source,
    page: clip(body.page, 200),
    mobile,
    ...details,
  };

  const jobs: Promise<Response>[] = [];
  if (process.env.LEAD_WEBHOOK_URL) {
    jobs.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      }),
    );
  }
  if (process.env.RESEND_API_KEY) {
    const rows = Object.entries(lead)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${esc(k)}</td><td style="padding:4px 0"><b>${esc(String(v))}</b></td></tr>`)
      .join("");
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_EMAIL_FROM ?? `${legalEntity.brand} Website <onboarding@resend.dev>`,
          to: (process.env.LEAD_EMAIL_TO || company.email).split(",").map((s) => s.trim()),
          subject: `${SUBJECT[source] ?? "New enquiry"}${details.company ? ` · ${details.company}` : ""} · ${mobile}${details.destination || details.route ? ` · ${details.destination || details.route}` : ""}`,
          html: `<h2 style="font-family:sans-serif">${SUBJECT[source] ?? "New website enquiry"}</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
        }),
      }),
    );
  }

  if (jobs.length === 0) {
    // No destination configured yet: keep the lead in the server logs so nothing is lost.
    console.warn("[enquiry] No LEAD_WEBHOOK_URL / RESEND_API_KEY configured. Lead:", JSON.stringify(lead));
    return NextResponse.json({ ok: true, stored: "log" });
  }

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[enquiry] Delivery failed:", JSON.stringify(lead), results);
    return NextResponse.json({ ok: false, error: "Could not record the enquiry." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
