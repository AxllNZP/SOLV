"use client";

import { useEffect, useRef } from "react";

/**
 * Entrada escalonada de los `[data-reveal]` al hacer scroll. Solo oculta lo que
 * todavía está bajo la pantalla, así que sin JavaScript se ve todo.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty("--reveal-delay", `${Math.min(order++, 5) * 80}ms`);
          el.setAttribute("data-reveal", "shown");
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of root.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.setAttribute("data-reveal", "hidden");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of root.querySelectorAll('[data-reveal="hidden"]')) el.setAttribute("data-reveal", "");
    };
  }, []);

  return ref;
}
