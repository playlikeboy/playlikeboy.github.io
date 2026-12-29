const fmt = (o: Intl.DateTimeFormatOptions) => (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
/** 29 Dec 2026 */
export const shortDate = fmt({ day: "numeric", month: "short", year: "numeric" });
/** 29 December 2026 */
export const longDate = fmt({ day: "numeric", month: "long", year: "numeric" });
export const dayOf = fmt({ day: "2-digit" });
export const monthOf = fmt({ month: "short" });
export const monthYear = fmt({ month: "long", year: "numeric" });
