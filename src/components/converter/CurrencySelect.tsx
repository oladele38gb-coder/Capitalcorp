"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { Flag } from "./Flag";
import { POPULAR, currencyName } from "@/lib/currency";

type Props = {
  label: string;
  value: string;
  onChange: (code: string) => void;
  codes: string[];
};

type Row = { kind: "header"; label: string } | { kind: "option"; code: string; name: string };

/** Searchable currency picker: flag + full name + code, popular currencies pinned on top. */
export function CurrencySelect({ label, value, onChange, codes }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  const all = useMemo(
    () =>
      codes
        .map((code) => ({ code, name: currencyName(code) }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [codes],
  );

  const rows: Row[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      const hits = all.filter(
        (c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q),
      );
      // exact code matches first
      hits.sort((a, b) => Number(b.code.toLowerCase() === q) - Number(a.code.toLowerCase() === q));
      return hits.map((c) => ({ kind: "option", ...c }));
    }
    const popular = POPULAR.filter((c) => codes.includes(c)).map((code) => ({
      kind: "option" as const,
      code,
      name: currencyName(code),
    }));
    return [
      { kind: "header", label: "Popular" },
      ...popular,
      { kind: "header", label: "All currencies" },
      ...all.map((c) => ({ kind: "option" as const, ...c })),
    ];
  }, [all, codes, query]);

  const options = rows.filter((r): r is Extract<Row, { kind: "option" }> => r.kind === "option");

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    inputRef.current?.focus();
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => setCursor(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${cursor}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  const choose = (code: string) => {
    onChange(code);
    setOpen(false);
    setQuery("");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const opt = options[cursor];
      if (opt) choose(opt.code);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  let optionIndex = -1;

  return (
    <div ref={rootRef} className="relative">
      <span
        id={`${id}-label`}
        className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {label}
      </span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-left shadow-sm transition-colors hover:border-sky focus-visible:border-sky"
      >
        <Flag code={value} />
        <span id={`${id}-value`} className="min-w-0 flex-1">
          <span className="block font-display text-lg font-semibold leading-none text-navy">{value}</span>
          <span className="mt-1 block truncate text-sm text-slate">{currencyName(value)}</span>
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-slate transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-20px_rgb(15_31_77/0.35)]">
          <div className="flex items-center gap-2 border-b border-line px-3">
            <Search className="h-4 w-4 text-slate" aria-hidden />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search currency or country"
              role="combobox"
              aria-expanded
              aria-controls={`${id}-list`}
              aria-activedescendant={options[cursor] ? `${id}-${options[cursor].code}` : undefined}
              aria-label={`Search ${label.toLowerCase()} currency`}
              className="h-12 w-full bg-transparent text-[0.95rem] outline-none placeholder:text-slate/60"
            />
          </div>
          <ul ref={listRef} id={`${id}-list`} role="listbox" className="max-h-72 overflow-y-auto py-1">
            {rows.map((row, i) => {
              if (row.kind === "header") {
                return (
                  <li
                    key={`h-${row.label}-${i}`}
                    role="presentation"
                    className="px-4 pb-1 pt-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate/70"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {row.label}
                  </li>
                );
              }
              optionIndex += 1;
              const idx = optionIndex;
              const selected = row.code === value;
              return (
                <li
                  key={`${row.code}-${i}`}
                  id={`${id}-${row.code}`}
                  data-index={idx}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setCursor(idx)}
                  onClick={() => choose(row.code)}
                  className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 ${
                    idx === cursor ? "bg-mist" : ""
                  }`}
                >
                  <Flag code={row.code} />
                  <span className="min-w-0 flex-1 truncate text-[0.95rem] text-ink">{row.name}</span>
                  <span className="font-display text-sm font-semibold text-slate">{row.code}</span>
                  {selected && <Check className="h-4 w-4 text-honolulu" aria-hidden />}
                </li>
              );
            })}
            {options.length === 0 && (
              <li className="px-4 py-6 text-center text-sm text-slate">No currency matches “{query}”.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
