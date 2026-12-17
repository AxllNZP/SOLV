"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01<>/{}[]=+*;:#$_ABCDEF";
/** Sin interacción, el movimiento se detiene solo (WCAG 2.2.2) y deja de gastar batería. */
const IDLE_MS = 5000;
const RADIUS = 170;

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/** Fondo del inicio: lluvia tenue de caracteres y nodos que se apartan del cursor. */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue("--accent").trim();
    const ink = styles.getPropertyValue("--muted").trim();
    const cell = coarse ? 34 : 28;
    const pointer = { x: -9999, y: -9999 };

    let width = 0;
    let height = 0;
    let columns: { head: number; speed: number }[] = [];
    let nodes: Node[] = [];
    let frame = 0;
    let last = 0;
    let activeUntil = 0;
    let visible = false;

    const draw = (step: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "12px ui-monospace, monospace";
      ctx.textAlign = "center";
      const rows = Math.ceil(height / cell);

      columns.forEach((column, c) => {
        column.head = (column.head + column.speed * step) % (rows + 14);
        for (let r = 0; r < rows; r++) {
          let x = c * cell + cell / 2;
          let y = r * cell + cell / 2;
          const trail = column.head - r;
          const rain = trail >= 0 && trail < 8 ? 1 - trail / 8 : 0;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const near = distance < RADIUS ? 1 - distance / RADIUS : 0;
          if (near && distance > 0) {
            x += (dx / distance) * near * 10;
            y += (dy / distance) * near * 10;
          }
          ctx.fillStyle = near || rain > 0.6 ? accent : ink;
          ctx.globalAlpha = 0.07 + rain * 0.16 + near * 0.38;
          ctx.fillText(GLYPHS[(c * 31 + r * 17 + ((c * r) % 7)) % GLYPHS.length], x, y);
        }
      });

      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      nodes.forEach((n, i) => {
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const push = distance < RADIUS && distance > 0 ? (1 - distance / RADIUS) * 1.6 : 0;
        n.x += (n.vx + (push ? (dx / distance) * push : 0)) * step * 60;
        n.y += (n.vy + (push ? (dy / distance) * push : 0)) * step * 60;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.min(width, Math.max(0, n.x));
        n.y = Math.min(height, Math.max(0, n.y));

        for (let j = i + 1; j < nodes.length; j++) {
          const gap = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
          if (gap > 130) continue;
          ctx.globalAlpha = (1 - gap / 130) * 0.22;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.45;
        ctx.fillRect(n.x - 2, n.y - 2, 4, 4);
      });
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible || document.hidden || reduced.matches || now > activeUntil) return;
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
      frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      activeUntil = performance.now() + IDLE_MS;
      if (frame || !visible || reduced.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Array.from({ length: Math.ceil(width / cell) }, (_, i) => ({ head: (i * 13) % 29, speed: 3 + ((i * 7) % 6) }));
      const count = Math.min(coarse ? 16 : 46, Math.round((width * height) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
      draw(0);
    };

    const onPointer = (e: PointerEvent) => {
      if (!visible || reduced.matches) return;
      const box = canvas.getBoundingClientRect();
      const inside = e.clientY >= box.top && e.clientY <= box.bottom;
      if (!inside) {
        pointer.x = pointer.y = -9999;
        return;
      }
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      wake();
    };
    const clearPointer = () => {
      pointer.x = pointer.y = -9999;
    };
    const onMotionChange = () => {
      clearPointer();
      draw(0);
      wake();
    };

    const size = new ResizeObserver(resize);
    size.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    seen.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("pointerup", clearPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer, { passive: true });
    document.addEventListener("visibilitychange", wake);
    reduced.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("pointerup", clearPointer);
      window.removeEventListener("pointercancel", clearPointer);
      document.removeEventListener("visibilitychange", wake);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="hero-canvas" />;
}
