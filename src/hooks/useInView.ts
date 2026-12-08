"use client";

import { useEffect, useRef } from "react";

/**
 * Marks the element with data-inview while it is on screen. It writes to the DOM
 * directly so CSS can pause or play animations without re-rendering.
 */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.setAttribute("data-inview", String(entry.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
