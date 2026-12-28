/** Client helper: records an enquiry with the business before any WhatsApp / email hand-off. */
export type LeadSource = "home-quick-quote" | "request-a-quote" | "service-quick-enquiry" | "contact" | "business-account" | "investor";

/**
 * "sent"   – delivered by email or webhook
 * "logged" – the server has no email / webhook set up, so it is only in the server logs
 * "failed" – not recorded
 */
export async function deliverLead(source: LeadSource, mobile: string, details: Record<string, string>): Promise<"sent" | "logged" | "failed"> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source, mobile, details, page: typeof window !== "undefined" ? window.location.pathname : "" }),
      keepalive: true,
    });
    if (!res.ok) return "failed";
    const data = (await res.json().catch(() => ({}))) as { stored?: string };
    return data.stored === "log" ? "logged" : "sent";
  } catch {
    return "failed";
  }
}

export async function submitLead(source: LeadSource, mobile: string, details: Record<string, string>): Promise<boolean> {
  return (await deliverLead(source, mobile, details)) !== "failed";
}
