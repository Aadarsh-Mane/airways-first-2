/**
 * GSTIN reader. A GST number already contains the state (characters 1-2), the
 * PAN (3-12) and a check character (15), so the business account form can fill
 * the state and type of company without asking.
 */
const STATES: Record<string, string> = {
  "01": "Jammu and Kashmir", "02": "Himachal Pradesh", "03": "Punjab", "04": "Chandigarh", "05": "Uttarakhand",
  "06": "Haryana", "07": "Delhi", "08": "Rajasthan", "09": "Uttar Pradesh", "10": "Bihar", "11": "Sikkim",
  "12": "Arunachal Pradesh", "13": "Nagaland", "14": "Manipur", "15": "Mizoram", "16": "Tripura", "17": "Meghalaya",
  "18": "Assam", "19": "West Bengal", "20": "Jharkhand", "21": "Odisha", "22": "Chhattisgarh", "23": "Madhya Pradesh",
  "24": "Gujarat", "26": "Dadra and Nagar Haveli and Daman and Diu", "27": "Maharashtra", "29": "Karnataka", "30": "Goa",
  "31": "Lakshadweep", "32": "Kerala", "33": "Tamil Nadu", "34": "Puducherry", "35": "Andaman and Nicobar Islands",
  "36": "Telangana", "37": "Andhra Pradesh", "38": "Ladakh",
};
export const indianStates = Object.values(STATES).sort((a, b) => a.localeCompare(b));

export const companyTypes = ["Private or public limited company", "Partnership or LLP", "Proprietorship", "Trust or society", "Government body", "Other"] as const;

/** 4th letter of the PAN = type of holder. */
const HOLDER: Record<string, (typeof companyTypes)[number]> = {
  C: "Private or public limited company",
  F: "Partnership or LLP",
  P: "Proprietorship",
  H: "Proprietorship",
  T: "Trust or society",
  A: "Trust or society",
  B: "Trust or society",
  G: "Government body",
  L: "Government body",
  J: "Other",
};

const ABC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const FORMAT = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z][A-Z][0-9A-Z]$/;

function checkChar(first14: string): string {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const p = ABC.indexOf(first14[i]) * (i % 2 ? 2 : 1);
    sum += Math.floor(p / 36) + (p % 36);
  }
  return ABC[(36 - (sum % 36)) % 36];
}

export const cleanGstin = (v: string) => v.toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 15);

export type GstinResult = { valid: boolean; state?: string; type?: (typeof companyTypes)[number] };

export function readGstin(raw: string): GstinResult {
  const v = cleanGstin(raw);
  return {
    valid: FORMAT.test(v) && !!STATES[v.slice(0, 2)] && checkChar(v) === v[14],
    state: STATES[v.slice(0, 2)],
    type: HOLDER[v[5]],
  };
}
