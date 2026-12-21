/**
 * Mobile number rules shared by every enquiry form and the /api/enquiry route.
 * Accepts a 10-digit Indian mobile (optionally with +91 / 0 prefix) or an
 * international number written with its country code (+ and 8–15 digits).
 */
export function normaliseMobile(raw: string): string | null {
  const v = raw.trim().replace(/[\s()-]/g, "");
  if (!v) return null;
  if (/^\+\d{8,15}$/.test(v)) {
    if (v.startsWith("+91")) return /^\+91[6-9]\d{9}$/.test(v) ? v : null;
    return v;
  }
  const digits = v.replace(/^(?:0|91)(?=[6-9]\d{9}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
}

export const mobileError = (raw: string) =>
  !raw.trim()
    ? "Mobile number is required."
    : normaliseMobile(raw)
      ? ""
      : "Enter a valid 10-digit mobile number.";

/** Keeps only characters that can appear in a phone number. */
export const cleanMobileInput = (v: string) => v.replace(/[^\d+\s-]/g, "").slice(0, 20);
