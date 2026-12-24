"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { byPower as items } from "@/lib/products";

const N = items.length;
const STEP = 360 / N;
const REST = 4000; // how long each charger stays in front, in milliseconds
const START = items.findIndex((p) => p.slug === "nxt-x");
const mod = (n: number) => ((n % N) + N) % N;
/** Shortest signed distance around the ring. */
const offset = (i: number, pos: number) => mod(i - pos + N / 2) - N / 2;

/** Places one charger on the turntable. --r (ring radius) comes from CSS, so it scales with the screen. */
function place(i: number, pos: number): React.CSSProperties {
  const d = offset(i, pos);
  const a = (d * STEP * Math.PI) / 180;
  const cos = Math.cos(a);
  const opacity = Math.max(0, Math.min(1, (cos + 0.15) * 1.2));
  return {
    transform: `translate3d(calc(var(--r) * ${Math.sin(a).toFixed(4)}), 0, calc(var(--r) * ${(cos - 1).toFixed(4)})) rotateY(${(d * STEP * 0.7).toFixed(2)}deg)`,
    opacity: Math.max(0.004, opacity).toFixed(3), // never quite 0, so the photo stays ready on the graphics chip
    zIndex: Math.round(cos * 100) + 100,
    pointerEvents: opacity > 0 ? "auto" : "none",
  };
}

export function Showroom() {
  const router = useRouter();
  const [active, setActive] = useState(START);
  const [chosen, setChosen] = useState(false); // the visitor picked this charger, so screen readers announce it
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const m = useRef({ pos: START, target: START, v: 0, raf: 0, last: 0, hover: false, seen: false, next: 0 });
  const drag = useRef({ on: false, moved: false, x: 0, start: 0, lastX: 0, lastT: 0, v: 0 });

  const paint = useCallback(() => {
    nodes.current.forEach((n, i) => n && Object.assign(n.style, place(i, m.current.pos), { zIndex: String(place(i, m.current.pos).zIndex) }));
    if (floor.current) floor.current.style.transform = `rotate(${(-m.current.pos * STEP).toFixed(2)}deg)`;
  }, []);

  const run = useCallback(() => {
    const s = m.current;
    if (s.raf) return;
    s.last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(48, t - s.last);
      s.last = t;
      // A critically damped spring: the turntable gathers speed and settles like something with weight.
      const w = drag.current.on ? 0.032 : 0.0075, x = s.pos - s.target, e = Math.exp(-w * dt), j = s.v + w * x;
      s.pos = s.target + (x + j * dt) * e;
      s.v = (s.v - w * j * dt) * e;
      if (Math.abs(s.pos - s.target) < 0.0008 && Math.abs(s.v) < 0.00001) { s.pos = s.target; s.v = 0; }
      paint();
      s.raf = s.pos === s.target ? 0 : requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }, [paint]);

  const aim = useCallback((target: number) => {
    m.current.target = target;
    setActive(mod(Math.round(target)));
    run();
  }, [run]);

  const step = useCallback((by: number) => aim(Math.round(m.current.target) + by), [aim]);
  /** The visitor changes the charger. It gets its full time in front, then the turntable carries on. */
  const choose = (by: number) => { setChosen(true); m.current.next = performance.now() + REST; step(by); };

  useEffect(() => {
    const s = m.current;
    const el = stage.current!;
    const io = new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; el.classList.toggle("rest", !e.isIntersecting); });
    io.observe(root.current!);
    // Unpack every photo before the first turn, so none of them causes a stutter as it comes round.
    const ready = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ready.disconnect();
      el.querySelectorAll<HTMLImageElement>("img.front").forEach((img) => { img.loading = "eager"; img.decode().catch(() => {}); });
    }, { rootMargin: "600px" });
    ready.observe(el);
    return () => { io.disconnect(); ready.disconnect(); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, []);

  useEffect(() => {
    // Always turning. It waits while the mouse, a finger or keyboard focus is on it, then carries on.
    const s = m.current;
    s.next = performance.now() + REST;
    const id = setInterval(() => {
      const now = performance.now();
      const busy = !s.seen || s.hover || drag.current.on || document.hidden || root.current?.querySelector(":focus-visible");
      if (busy) s.next = Math.max(s.next, now + 1500);
      else if (now >= s.next) { s.next = now + REST; setChosen(false); step(1); }
    }, 200);
    return () => clearInterval(id);
  }, [step]);

  const down = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { on: true, moved: false, x: e.clientX, start: m.current.pos, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  };
  const move = (e: React.PointerEvent) => {
    const el = stage.current!, r = el.getBoundingClientRect(), g = drag.current;
    if (!g.on) return;
    const dx = e.clientX - g.x;
    if (!g.moved && Math.abs(dx) > 6) { g.moved = true; setChosen(true); el.setPointerCapture(e.pointerId); }
    if (!g.moved) return;
    const unit = Math.min(260, r.width * 0.55);
    const dt = Math.max(1, e.timeStamp - g.lastT);
    g.v = g.v * 0.6 + ((g.lastX - e.clientX) / unit / dt) * 0.4;
    g.lastX = e.clientX;
    g.lastT = e.timeStamp;
    aim(g.start - dx / unit);
  };
  const up = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g.on) return;
    g.on = false;
    m.current.next = performance.now() + REST;
    if (!g.moved) return;
    const from = Math.round(g.start);
    const v = e.timeStamp - g.lastT > 90 ? 0 : g.v;
    let to = Math.round(m.current.target + Math.max(-0.4, Math.min(0.4, v * 160)));
    // A short, clear swipe always moves on by one charger.
    if (to === from && Math.abs(m.current.target - g.start) > 0.12) to = from + Math.sign(m.current.target - g.start);
    aim(to);
  };
  const hold = {
    onPointerEnter: (e: React.PointerEvent) => { m.current.hover = e.pointerType === "mouse"; },
    onPointerLeave: () => { m.current.hover = false; },
  };
  const click = (i: number) => {
    if (drag.current.moved) return;
    const d = Math.round(offset(i, m.current.target));
    if (d) choose(d); else router.push(`/products/${items[i].slug}`);
  };

  const p = items[active];
  return (
    <section
      ref={root} className="showroom" aria-roledescription="carousel" aria-label="NXT CHARGE chargers"
      onKeyDown={(e) => { if (e.key === "ArrowRight") choose(1); if (e.key === "ArrowLeft") choose(-1); }}
    >
      <div className="wrap showroom-in">
        <h2>Swipe through <em className="script">the range</em></h2>

        <div
          ref={stage} className="stage" aria-hidden="true"
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} {...hold}
        >
          <div className="floor"><div ref={floor}><i /></div></div>
          {items.map((it, i) => (
            <div key={it.slug} ref={(n) => { nodes.current[i] = n; }} className={i === active ? "unit on" : "unit"} style={place(i, START)} onClick={() => click(i)}>
              <span className="shade" />
              <div className="unit-body">
                {/* Dark copies behind the photo give it a solid edge as it turns. */}
                {[1, 2, 3].map((k) => (
                  <Image key={k} className="edge" src={it.image} alt="" width={it.size[0]} height={it.size[1]} draggable={false} style={{ transform: `translateZ(calc(var(--deep) * -${k}))` }} />
                ))}
                <Image className="front" src={it.image} alt="" width={it.size[0]} height={it.size[1]} draggable={false} />
                {i === active && <span className="shine" style={{ maskImage: `url(${it.image})`, WebkitMaskImage: `url(${it.image})` }}><i /></span>}
              </div>
            </div>
          ))}
        </div>

        <div className="show-info" {...hold}>
          <div className="show-text" key={p.slug} aria-live={chosen ? "polite" : "off"}>
            <h3><span className="model">{p.name}</span><small>{p.variant}</small></h3>
            <p>{p.summary}</p>
          </div>
          <div className="show-power">
            <span><b>{p.kw}</b> kW</span>
            <span className="gauge" aria-hidden="true"><i style={{ width: `${(p.kw / 480) * 100}%` }} /></span>
          </div>
          <Link href={`/products/${p.slug}`} className="btn btn-lime">View this charger</Link>
        </div>

        <div className="show-nav" {...hold}>
          <button className="arrow" onClick={() => choose(-1)} aria-label="Previous charger"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <div className="ticks">
            {items.map((it, i) => (
              <button key={it.slug} aria-label={`${it.name} ${it.variant}`} aria-current={i === active ? "true" : undefined} onClick={() => choose(Math.round(offset(i, m.current.target)))}><i /></button>
            ))}
          </div>
          <button className="arrow" onClick={() => choose(1)} aria-label="Next charger"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
    </section>
  );
}
