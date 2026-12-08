"use client";

import { useEffect } from "react";
import { useInView } from "@/hooks/useInView";

const GLYPHS = "01<>/{}[]=+*;:01ABCDEF01";
const COLUMNS = 18;
// One copy must be taller than the section on a phone.
const ROWS = 48;

// Deterministic, so the server and client render the same characters.
const columns = Array.from({ length: COLUMNS }, (_, c) =>
  Array.from({ length: ROWS }, (_, r) => GLYPHS[(c * 31 + r * 17 + ((c * r) % 7)) % GLYPHS.length]).join("\n"),
);

/** Ambient motion stops on its own, so it needs no pause control (WCAG 2.2.2). */
const RUN_MS = 4800;

export default function MatrixLayer() {
  const ref = useInView<HTMLDivElement>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      const visible = el.getAttribute("data-inview") === "true";
      el.toggleAttribute("data-running", visible);
      if (visible) timer = window.setTimeout(() => el.removeAttribute("data-running"), RUN_MS);
    });
    observer.observe(el, { attributes: true, attributeFilter: ["data-inview"] });
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [ref]);

  return (
    <div ref={ref} aria-hidden="true" className="matrix">
      {columns.map((glyphs, i) => (
        <span key={i} className="matrix-column">
          {/* The text is doubled so the loop has no seam. */}
          <span style={{ animationDuration: `${16 + ((i * 5) % 13)}s`, animationDelay: `-${(i * 3) % 11}s` }}>
            {`${glyphs}\n${glyphs}`}
          </span>
        </span>
      ))}
    </div>
  );
}
