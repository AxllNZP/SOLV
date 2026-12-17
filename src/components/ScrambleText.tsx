"use client";

import { useEffect, useRef } from "react";

const NOISE = "01<>/{}[]=+*#$_ABCDEF";
const DURATION_MS = 900;

/**
 * Efecto "decrypt". El texto real va en el HTML y en el lector de pantalla;
 * solo la copia visible se revuelve un instante.
 */
export default function ScrambleText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Se cambia el valor del nodo que React ya controla, sin reemplazarlo.
    const node = ref.current?.firstChild;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Si la intro de marca está en pantalla, espera a que termine.
    const delay = document.documentElement.getAttribute("data-intro") === "play" ? 750 : 0;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now + delay;
      const solved = Math.floor((Math.max(0, now - start) / DURATION_MS) * text.length);
      node.nodeValue = Array.from(text, (char, i) =>
        i < solved || char === " " || char === "·" ? char : NOISE[Math.floor(Math.random() * NOISE.length)],
      ).join("");
      if (solved < text.length) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      node.nodeValue = text;
    };
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </>
  );
}
