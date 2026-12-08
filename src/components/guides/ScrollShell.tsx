"use client";

import { useEffect, useRef } from "react";

/** Wraps a horizontally scrollable block and flags when content is still off to the right. */
export default function ScrollShell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = ref.current;
    const scroller = shell?.querySelector<HTMLElement>("[role=region]");
    if (!shell || !scroller) return;
    const update = () => {
      shell.toggleAttribute("data-more", scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1);
    };
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    scroller.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", update);
    };
  });

  return (
    <div ref={ref} className="scroll-shell">
      {children}
    </div>
  );
}
