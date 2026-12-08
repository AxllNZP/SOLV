"use client";

import { useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { ROI_COPY } from "@/data/roi-copy";
import { useInView } from "@/hooks/useInView";
import { calculateRoi, DEFAULT_INPUTS, type RoiInputs } from "@/lib/roi";

type Key = keyof RoiInputs;

const FIELDS: Record<Key, { max?: number; unit?: "money" | "min" | "%" }> = {
  runsPerMonth: {},
  minutesPerRun: { unit: "min" },
  hourlyCost: { unit: "money" },
  automatedShare: { max: 100, unit: "%" },
  errorRate: { max: 100, unit: "%" },
  errorCost: { unit: "money" },
  errorReduction: { max: 100, unit: "%" },
  setupCost: { unit: "money" },
  monthlyCost: { unit: "money" },
};

const GROUPS: { id: "today" | "errors" | "automation"; keys: Key[] }[] = [
  { id: "today", keys: ["runsPerMonth", "minutesPerRun", "hourlyCost"] },
  { id: "errors", keys: ["errorRate", "errorCost"] },
  { id: "automation", keys: ["automatedShare", "errorReduction", "setupCost", "monthlyCost"] },
];

const CURRENCIES = ["USD", "PEN", "EUR", "MXN", "COP"];

type Draft = Record<Key, string>;

const toDraft = (v: RoiInputs) =>
  Object.fromEntries(Object.entries(v).map(([k, n]) => [k, String(n)])) as Draft;

const controlClass =
  "flex min-h-11 items-center rounded-md border bg-well transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent2";

export default function RoiCalculator() {
  const { locale } = useLocale();
  const copy = ROI_COPY[locale];
  const [draft, setDraft] = useState<Draft>(() => toDraft(DEFAULT_INPUTS));
  const [currency, setCurrency] = useState("USD");
  const [touched, setTouched] = useState(false);
  const resultsRef = useInView<HTMLElement>();

  const inputs = Object.fromEntries(
    (Object.keys(FIELDS) as Key[]).map((key) => {
      const n = Number(draft[key]);
      return [key, Math.min(Number.isFinite(n) ? Math.max(n, 0) : 0, FIELDS[key].max ?? 1e12)];
    }),
  ) as unknown as RoiInputs;
  const r = calculateRoi(inputs);

  const format = (n: number, options: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(copy.numberLocale, options).format(n);
  const money = (n: number) => format(n, { style: "currency", currency, maximumFractionDigits: 0 });
  const num = (n: number) => format(n, { maximumFractionDigits: 1 });
  const percent = (n: number | null) =>
    n === null ? copy.notApplicable : format(n / 100, { style: "percent", maximumFractionDigits: 1 });

  const payback = r.paybackMonths === null ? copy.neverRecovered : `${num(r.paybackMonths)} ${copy.months}`;
  const headline = [
    { label: copy.results.netSaving, value: money(r.netMonthlySaving), negative: r.netMonthlySaving < 0 },
    { label: copy.results.payback, value: payback, negative: r.paybackMonths === null },
    { label: copy.results.roi12, value: percent(r.roi12), negative: (r.roi12 ?? 0) < 0 },
  ];
  const detail = [
    { label: copy.results.currentCost, value: money(r.currentMonthlyCost) },
    { label: copy.results.hoursSaved, value: `${num(r.hoursSaved)} h` },
    { label: copy.results.netYear1, value: money(r.netYear1) },
    { label: copy.results.roi36, value: percent(r.roi36) },
  ];

  /** Says what the calculation does with a value it cannot use as typed. */
  const notice = (key: Key) => {
    if (draft[key].trim() === "") return copy.emptyValue;
    const n = Number(draft[key]);
    const { max } = FIELDS[key];
    if (n < 0) return copy.minimumUsed;
    if (max !== undefined && n > max) return copy.maximumUsed;
    return null;
  };

  return (
    <div className="roi grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" data-touched={touched || undefined}>
      <div className="min-w-0">
        <form onSubmit={(e) => e.preventDefault()} noValidate className="rounded-lg border border-border bg-surface p-5 sm:p-6">
          <label className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="font-semibold">{copy.currency}</span>
            <span className={`${controlClass} border-control`}>
              <select
                value={currency}
                onChange={(e) => {
                  setTouched(true);
                  setCurrency(e.target.value);
                }}
                className="min-h-10 cursor-pointer rounded-md bg-well px-3 text-base outline-none sm:text-sm"
              >
                {CURRENCIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </span>
          </label>

          {GROUPS.map((group) => (
            <fieldset key={group.id} className="mt-6 border-t border-border pt-4">
              <legend className="float-left mb-3 w-full text-base font-bold">{copy.groups[group.id]}</legend>
              <div className="clear-both grid gap-4 sm:grid-cols-2">
                {group.keys.map((key) => {
                  const { max, unit } = FIELDS[key];
                  const message = notice(key);
                  return (
                    <div key={key} className="flex flex-col">
                      <label htmlFor={key} className="mb-1.5 text-sm leading-snug text-muted">
                        {copy.fields[key]}
                      </label>
                      <div className={`${controlClass} ${message ? "border-amber-300" : "border-control"}`}>
                        <input
                          id={key}
                          type="number"
                          inputMode="decimal"
                          min={0}
                          max={max}
                          step="any"
                          value={draft[key]}
                          onChange={(e) => {
                            setTouched(true);
                            setDraft((d) => ({ ...d, [key]: e.target.value }));
                          }}
                          aria-invalid={message ? true : undefined}
                          aria-describedby={message ? `${key}-notice` : undefined}
                          className="w-full min-w-0 scroll-mb-28 bg-transparent px-3 py-2 text-base tabular-nums outline-none sm:text-sm"
                        />
                        {unit && (
                          <span aria-hidden="true" className="shrink-0 pr-3 text-xs text-muted">
                            {unit === "money" ? currency : unit}
                          </span>
                        )}
                      </div>
                      {message && (
                        <p id={`${key}-notice`} className="mt-1.5 text-xs leading-snug text-amber-300">
                          {message}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <button
            type="button"
            onClick={() => {
              setTouched(true);
              setDraft(toDraft(DEFAULT_INPUTS));
            }}
            className="btn btn-secondary mt-6"
          >
            {copy.reset}
          </button>
        </form>

        {/* Phones: keeps the key figures next to the field being edited. */}
        <div className="roi-bar sticky bottom-0 z-10 -mx-5 flex items-center gap-3 border-t border-control bg-background px-5 py-3 lg:hidden">
          <dl className="grid min-w-0 flex-1 grid-cols-2 gap-3">
            {headline.slice(0, 2).map((item) => (
              <div key={item.label} className="flex min-w-0 flex-col justify-between">
                <dt className="text-xs leading-tight text-muted">{item.label}</dt>
                <dd className={`text-sm font-bold tabular-nums [overflow-wrap:anywhere] min-[360px]:text-base ${item.negative ? "text-red-300" : "text-accent2"}`}>
                  <span key={item.value} className="value-flash rounded">{item.value}</span>
                </dd>
              </div>
            ))}
          </dl>
          <a href="#roi-results" className="btn btn-secondary max-w-24 shrink-0 !px-2.5 !text-xs leading-tight">
            {copy.seeResults}
          </a>
        </div>
      </div>

      <section
        id="roi-results"
        ref={resultsRef}
        aria-labelledby="roi-results-title"
        className="roi-results h-fit min-w-0 scroll-mt-20 rounded-lg border border-control bg-surface p-5 sm:p-6 lg:sticky lg:top-20"
      >
        <h2 id="roi-results-title" className="text-lg font-bold">{copy.resultsTitle}</h2>
        <dl className="mt-4 space-y-4">
          {headline.map((item) => (
            <div key={item.label}>
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className={`display text-3xl font-extrabold tabular-nums [overflow-wrap:anywhere] ${item.negative ? "text-red-300" : "text-accent2"}`}>
                <span key={item.value} className="value-flash rounded">{item.value}</span>
              </dd>
            </div>
          ))}
        </dl>
        {r.paybackMonths === null && (
          <p className="mt-4 rounded-md border border-red-300/60 p-3 text-sm leading-relaxed text-red-300">{copy.noSaving}</p>
        )}
        <dl className="mt-5 border-t border-border">
          {detail.map((item) => (
            <div key={item.label} className="flex items-baseline justify-between gap-4 border-b border-border py-2.5">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="text-right font-semibold tabular-nums">
                <span key={item.value} className="value-flash rounded">{item.value}</span>
              </dd>
            </div>
          ))}
        </dl>
        {/* One short announcement instead of every figure on each keystroke. */}
        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {touched ? headline.map((item) => `${item.label}: ${item.value}.`).join(" ") : ""}
        </p>
      </section>
    </div>
  );
}
