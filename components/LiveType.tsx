"use client";
import { useEffect, useRef } from "react";
import { effects } from "@/lib/site";
import { axes } from "@/lib/power";

/**
 * Lettering that carries power: each letter is as wide and heavy as its share of the range (0 = 3.3 kW, 1 = 480 kW).
 * Letters near the mouse swell a little and the rest give way, as if current were passing through.
 * One pulse runs through on load, and another when the word is tapped. Nothing runs while it is at rest.
 */
export function LiveType({ words, from, to = from }: { words: string[]; from: number; to?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const total = words.join("").length;
  let n = 0;
  const letters = words.map((w) => [...w].map((ch) => ({ ch, t: from + ((to - from) * n++) / Math.max(1, total - 1) })));

  useEffect(() => {
    const el = ref.current;
    if (!el || !effects.livingLetters) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = [...el.querySelectorAll<HTMLElement>("i")];
    const rest = nodes.map((s) => Number(s.dataset.t));
    const now = nodes.map(() => 0);
    let centres: [number, number][] = [], em = 100, raf = 0, last = 0, pulse = -1;
    let mouse: [number, number] | null = null;

    // Positions are measured at rest, so a swelling letter never chases its own movement.
    const measure = () => {
      const box = el.getBoundingClientRect();
      em = parseFloat(getComputedStyle(el).fontSize);
      centres = nodes.map((s) => { const r = s.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
    };
    const tick = (t: number) => {
      const k = 1 - Math.exp(-Math.min(48, t - last) / 130);
      last = t;
      let at = mouse;
      let goal: number[];
      if (pulse >= 0) {
        const p = (t - pulse) / 1500;
        if (p > 1) pulse = -1;
        goal = nodes.map((_, i) => Math.exp(-(((i / nodes.length - (p * 1.5 - 0.25)) / 0.13) ** 2)));
      } else if (at) {
        goal = centres.map(([x, y]) => Math.exp(-((x - at![0]) ** 2 + ((y - at![1]) * 1.4) ** 2) / (em * 0.95) ** 2));
      } else goal = nodes.map(() => 0);
      // Whatever one letter gains the others give up, so the line keeps its length.
      const mean = goal.reduce((a, b) => a + b, 0) / goal.length;
      let busy = pulse >= 0;
      nodes.forEach((s, i) => {
        const g = goal[i] - mean;
        now[i] += (g - now[i]) * k;
        if (Math.abs(g - now[i]) > 0.004) busy = true; else now[i] = g;
        const [wdth, wght] = axes(rest[i]);
        s.style.fontStretch = `${Math.max(75, Math.min(125, wdth + now[i] * 15)).toFixed(2)}%`;
        s.style.fontWeight = Math.max(200, Math.min(900, wght + now[i] * 170)).toFixed(0);
      });
      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, pad = em * 1.2;
      const near = x > -pad && y > -pad && x < r.width + pad && y < r.height + pad;
      if (!near && !mouse) return;
      mouse = near ? [x, y] : null;
      wake();
    };
    const run = () => { pulse = performance.now(); wake(); };
    const tap = (e: PointerEvent) => { if (e.pointerType !== "mouse") run(); };

    let gone = false;
    document.fonts.ready.then(() => { if (!gone) { measure(); run(); } });
    const settle = () => { if (!raf) measure(); };
    addEventListener("resize", settle);
    addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerdown", tap, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      removeEventListener("resize", settle);
      removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", tap);
    };
  }, []);

  return (
    <>
      <span className="sr">{words.join(" ")}</span>
      <span ref={ref} className="live" aria-hidden="true">
        {letters.map((w, i) => (
          <span key={i}>{w.map(({ ch, t }, j) => {
            const [wdth, wght] = axes(t);
            return <i key={j} data-t={t.toFixed(3)} style={{ fontStretch: `${wdth.toFixed(2)}%`, fontWeight: Math.round(wght) }}>{ch}</i>;
          })}</span>
        ))}
      </span>
    </>
  );
}
