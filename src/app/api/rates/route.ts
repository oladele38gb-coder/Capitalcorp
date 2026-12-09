import { NextResponse } from "next/server";
import type { RatesPayload } from "@/lib/currency";

/**
 * Exchange rates proxy.
 *
 * - If EXCHANGERATE_API_KEY is set, uses the paid ExchangeRate-API v6 endpoint
 *   (the same provider the current capitalcorplimited.com converter uses).
 * - Otherwise falls back to ExchangeRate-API's free open endpoint, which needs
 *   no key, updates once a day and requires attribution (shown under the converter).
 *
 * Rates are fetched once against USD and cached for an hour; the client
 * derives any currency pair from them, so the key never reaches the browser.
 */

export const revalidate = 3600;

type UpstreamResponse = {
  result: string;
  base_code: string;
  time_last_update_unix: number;
  time_next_update_unix?: number;
  rates?: Record<string, number>;
  conversion_rates?: Record<string, number>;
};

export async function GET() {
  const key = process.env.EXCHANGERATE_API_KEY;
  const url = key
    ? `https://v6.exchangerate-api.com/v6/${encodeURIComponent(key)}/latest/USD`
    : "https://open.er-api.com/v6/latest/USD";

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`Upstream ${res.status}`);
    const data = (await res.json()) as UpstreamResponse;
    const rates = data.conversion_rates ?? data.rates;
    if (data.result !== "success" || !rates) throw new Error("Upstream returned no rates");

    const payload: RatesPayload = {
      base: data.base_code,
      rates,
      updatedAt: data.time_last_update_unix,
      nextUpdateAt: data.time_next_update_unix ?? null,
      provider: key ? "ExchangeRate-API" : "ExchangeRate-API (open access)",
    };
    return NextResponse.json(payload, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch (err) {
    console.error("[rates]", err);
    return NextResponse.json({ error: "Rates are temporarily unavailable." }, { status: 502 });
  }
}
