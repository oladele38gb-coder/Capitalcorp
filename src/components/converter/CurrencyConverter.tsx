"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Loader2, RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CurrencySelect } from "./CurrencySelect";
import { AnimatedNumber, EASE } from "../motion";
import { Flag } from "./Flag";
import {
  currencyName,
  formatAmount,
  formatRate,
  type RatesPayload,
} from "@/lib/currency";

type Result = {
  from: string;
  to: string;
  amount: number;
  converted: number;
  rate: number;
};

export function CurrencyConverter() {
  const [data, setData] = useState<RatesPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("NGN");
  const [amount, setAmount] = useState("1,000");
  const [result, setResult] = useState<Result | null>(null);
  const [swapTurns, setSwapTurns] = useState(0);

  const load = () => {
    setError(null);
    fetch("/api/rates")
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error ?? "Rates unavailable");
        return json as RatesPayload;
      })
      .then(setData)
      .catch((e: Error) => setError(e.message));
  };

  useEffect(load, []);

  const codes = useMemo(() => (data ? Object.keys(data.rates) : ["USD", "NGN"]), [data]);
  const numericAmount = Number(amount.replace(/,/g, ""));
  const amountValid = amount.trim() !== "" && Number.isFinite(numericAmount) && numericAmount >= 0;

  const compare = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!data || !amountValid) return;
    const rate = data.rates[to] / data.rates[from];
    setResult({ from, to, amount: numericAmount, converted: numericAmount * rate, rate });
  };

  // Show the default pair as soon as rates arrive.
  useEffect(() => {
    if (data && !result) compare();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const stale =
    result && (result.from !== from || result.to !== to || result.amount !== numericAmount);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setSwapTurns((t) => t + 1);
  };

  const onAmountChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d.]/g, "");
    const [int, ...rest] = cleaned.split(".");
    const dec = rest.length ? `.${rest.join("").slice(0, 2)}` : "";
    const intFormatted = int ? Number(int).toLocaleString("en") : "";
    setAmount(intFormatted + dec);
  };

  const updated = data
    ? new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Africa/Lagos",
      }).format(new Date(data.updatedAt * 1000))
    : null;

  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_30px_80px_-40px_rgb(15_31_77/0.35)] sm:p-8">
      <form onSubmit={compare} className="space-y-6" aria-describedby="fx-disclaimer">
        {/* Currency boxes with the swap arrows between them, as sketched */}
        <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <CurrencySelect label="From" value={from} onChange={setFrom} codes={codes} />
          <div className="flex justify-center sm:pb-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={swap}
              aria-label={`Swap currencies: convert ${to} to ${from}`}
              className="grid h-12 w-12 place-items-center rounded-full border border-line bg-mist text-navy transition-colors hover:border-sky hover:bg-sky hover:text-white"
            >
              <motion.span
                className="max-sm:rotate-90"
                animate={{ rotate: swapTurns * 180 }}
                transition={{ type: "spring", stiffness: 200, damping: 16 }}
              >
                <ArrowLeftRight className="h-5 w-5" aria-hidden />
              </motion.span>
            </motion.button>
          </div>
          <CurrencySelect label="To" value={to} onChange={setTo} codes={codes} />
        </div>

        <label className="block">
          <span
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Amount
          </span>
          <span className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 shadow-sm transition-colors focus-within:border-sky">
            <Flag code={from} />
            <input
              inputMode="decimal"
              autoComplete="off"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              aria-invalid={!amountValid}
              className="h-14 w-full bg-transparent font-display text-2xl font-semibold text-navy outline-none"
            />
            <span className="font-display text-sm font-semibold text-slate">{from}</span>
          </span>
        </label>

        <div className="flex justify-center">
          <motion.button
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            disabled={!data || !amountValid}
            className="inline-flex min-w-48 items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-honolulu disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!data && !error && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            Compare
          </motion.button>
        </div>
      </form>

      <div aria-live="polite" className="mt-8">
        {error && (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-mist p-6 text-center text-slate">
            <p>We couldn&rsquo;t load exchange rates right now.</p>
            <button
              type="button"
              onClick={load}
              className="inline-flex items-center gap-2 text-sm font-semibold text-honolulu hover:underline"
            >
              <RefreshCw className="h-4 w-4" aria-hidden /> Try again
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={`${result.from}-${result.to}`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: stale ? 0.6 : 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8"
            >
              <p className="text-sm text-white/70">
                {formatAmount(result.amount, result.from)} {currencyName(result.from)} =
              </p>
              <p className="mt-2 break-words font-display text-[clamp(2rem,5vw,3rem)] font-medium leading-tight tabular-nums">
                <AnimatedNumber value={result.converted} format={(n) => formatAmount(n, result.to)} />
              </p>
              <p className="mt-1 text-lg font-medium text-aqua">{currencyName(result.to)}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 border-t border-white/15 pt-4 text-sm text-white/80">
                <span>
                  1 {result.from} = {formatRate(result.rate)} {result.to}
                </span>
                <span>
                  1 {result.to} = {formatRate(1 / result.rate)} {result.from}
                </span>
              </div>
              <AnimatePresence>
                {stale && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 text-sm text-aqua"
                  >
                    Press Compare to update.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {!result && !error && (
          <div className="h-40 animate-pulse rounded-2xl bg-mist" aria-label="Loading rates" />
        )}

        <p id="fx-disclaimer" className="mt-4 text-center text-xs leading-relaxed text-slate">
          Indicative mid-market rates, for information only. Not an offer to buy or sell currency.
          {updated && <> Last updated {updated} (Lagos time).</>}{" "}
          <a
            href="https://www.exchangerate-api.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line underline-offset-2 hover:text-navy"
          >
            Rates by Exchange Rate API
          </a>
        </p>
      </div>
    </div>
  );
}
