/** One divisor for every service, as instructed by the client (24 Dec 2026). */
export const VOLUMETRIC_DIVISOR = 5000;

/** Volumetric weight in kg from centimetres. */
export const volumetricKg = (l: number, w: number, h: number, packages = 1) => (l * w * h * packages) / VOLUMETRIC_DIVISOR;
