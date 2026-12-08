"use client";

import { useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { useInView } from "@/hooks/useInView";

const delay = (ms: number) => ({ "--step": `${ms}ms` }) as React.CSSProperties;

/** Illustrative side-by-side preview. Plays once; nothing is actually compared. */
export default function DocuDemo() {
  const { t } = useLocale();
  const d = t.tools.docu;
  const ref = useInView<HTMLElement>();
  const [run, setRun] = useState(0);

  const versions = [
    { key: "old", label: d.original, sign: "−", signClass: "text-red-300" },
    { key: "new", label: d.modified, sign: "+", signClass: "text-green-300" },
  ] as const;

  return (
    <figure
      ref={ref}
      className="demo flex min-w-0 flex-col justify-center border-t border-border bg-well p-5 sm:p-6 lg:border-l lg:border-t-0"
    >
      {/* Remounting on replay restarts the CSS timeline. */}
      <div key={run} data-replay={run > 0 || undefined} className="demo-run">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
          <p>{d.specimenTitle}</p>
          <p className="demo-fade rounded border border-border px-2 py-1 text-foreground" style={delay(1500)}>
            {d.changes}
          </p>
        </div>
        <div className="relative mt-3 grid gap-3 overflow-hidden sm:grid-cols-2">
          {versions.map((v) => (
            <div key={v.key} className="rounded-md border border-border bg-background p-3">
              <p className="border-b border-border pb-2 text-xs font-semibold">{v.label}</p>
              <div className="mt-3 space-y-3 font-mono text-xs leading-relaxed">
                {d.lines.map((l, i) => (
                  <p key={l.before} className="grid grid-cols-[1rem_1fr]">
                    <span aria-hidden="true" className={`demo-fade ${v.signClass}`} style={delay(500 + i * 450)}>
                      {v.sign}
                    </span>
                    <span>
                      {l.before}
                      {v.key === "old" ? (
                        <del className="diff-mark diff-removed" style={delay(500 + i * 450)}>{l.old}</del>
                      ) : (
                        <ins className="diff-mark diff-added no-underline" style={delay(650 + i * 450)}>{l.new}</ins>
                      )}
                      {l.after}
                    </span>
                  </p>
                ))}
                <p className="pl-4 text-muted">{d.unchanged}</p>
              </div>
            </div>
          ))}
          <span aria-hidden="true" className="demo-scan" />
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-muted">
        <span>{d.specimenNote}</span>
        <button type="button" onClick={() => setRun((n) => n + 1)} className="demo-replay link min-h-9 cursor-pointer text-foreground">
          {d.replay}
        </button>
      </figcaption>
    </figure>
  );
}
