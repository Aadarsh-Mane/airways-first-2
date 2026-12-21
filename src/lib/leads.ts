/** Client helper: records an enquiry with the business before any WhatsApp / email hand-off. */
export type LeadSource = "home-quick-quote" | "request-a-quote" | "service-quick-enquiry" | "contact";

export async function submitLead(source: LeadSource, mobile: string, details: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source, mobile, details, page: typeof window !== "undefined" ? window.location.pathname : "" }),
      keepalive: true,
    });
    return res.ok;
  } catch {
    return false;
  }
}
