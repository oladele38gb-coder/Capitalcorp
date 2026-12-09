/**
 * Currency helpers: display names come from the browser's Intl data,
 * flags from the `flag-icons` SVG set (emoji flags don't render on Windows).
 */

// Currencies whose ISO code doesn't start with the issuing country's code,
// or which are shared by several countries.
const FLAG_OVERRIDES: Record<string, string | null> = {
  EUR: "eu",
  ANG: "cw", // Netherlands Antillean guilder – Curaçao
  XCG: "cw", // Caribbean guilder – Curaçao & Sint Maarten
  XCD: "ag", // East Caribbean dollar – shown with Antigua & Barbuda
  XPF: "pf", // CFP franc – French Polynesia
  XAF: null, // Central African CFA franc – multi-country
  XOF: null, // West African CFA franc – multi-country
  XDR: null, // IMF special drawing rights
  XAU: null,
  XAG: null,
};

export const regionalLabel: Record<string, string> = {
  XAF: "CFA",
  XOF: "CFA",
  XDR: "SDR",
};

/** ISO 3166 alpha-2 (lowercase) for a currency, or null when there's no single flag. */
export function flagFor(code: string): string | null {
  if (code in FLAG_OVERRIDES) return FLAG_OVERRIDES[code];
  if (code.startsWith("X")) return null;
  return code.slice(0, 2).toLowerCase();
}

let displayNames: Intl.DisplayNames | null = null;
export function currencyName(code: string): string {
  try {
    displayNames ??= new Intl.DisplayNames(["en"], { type: "currency" });
    return displayNames.of(code) ?? code;
  } catch {
    return code;
  }
}

/** Shown at the top of the dropdown, in this order. */
export const POPULAR = ["NGN", "USD", "GBP", "EUR", "CAD", "CNY", "AED", "ZAR", "GHS", "JPY", "CHF", "AUD"];

export function formatAmount(value: number, code: string, maxFraction?: number) {
  const digits = maxFraction ?? (Math.abs(value) >= 1 ? 2 : 6);
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: Math.min(2, digits),
      maximumFractionDigits: digits,
    }).format(value);
  } catch {
    return `${value.toLocaleString("en", { maximumFractionDigits: digits })} ${code}`;
  }
}

export function formatRate(value: number) {
  const digits = value >= 100 ? 2 : value >= 1 ? 4 : 6;
  return value.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: digits });
}

export type RatesPayload = {
  base: string;
  rates: Record<string, number>;
  updatedAt: number; // unix seconds
  nextUpdateAt: number | null;
  provider: string;
};
