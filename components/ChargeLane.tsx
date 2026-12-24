"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Vehicle, port, type Kind } from "./Vehicles";

/** Bays from left to right. Small screens show fewer (see CSS). */
const bays = [
  { image: "/images/x.webp", w: 729, h: 1104 },
  { image: "/images/slash-ccs2.webp", w: 741, h: 1085 },
  { image: "/images/megawatt.webp", w: 810, h: 900 },
];

/** Waves of vehicles, one per bay. Each wave drives in as the one before it leaves. */
const waves: [Kind, string][][] = [
  [["sedan", "#c0f900"], ["suv", "#f4f4f8"], ["sedan", "#7c36ff"]],
  [["auto", "#c0f900"], ["sedan", "#e8433f"], ["suv", "#3d7bff"]],
  [["suv", "#8b5cff"], ["sedan", "#f4f4f8"], ["suv", "#c0f900"]],
  [["scooter", "#f4f4f8"], ["suv", "#ff8a1f"], ["sedan", "#29c5c9"]],
];
const WAVE = 7; // seconds between waves; the CSS loop is waves.length * WAVE = 28s

export function ChargeLane() {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  const [playing, setPlaying] = useState(true);
  // Devices set to reduce motion start on a still scene, and the Play button brings it to life.
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    if (!root.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className={`lane${asked ? " go" : ""}${playing && visible ? "" : " paused"}`} aria-label="Vehicles charging at an NXT CHARGE station">
      <div className="wrap lane-head">
        <h2>Drive in, charge, <em className="script">drive out</em></h2>
        <button className="play" onClick={() => { setAsked(true); setPlaying(!playing); }} aria-label={playing ? "Pause vehicle animation" : "Play vehicle animation"}>{playing ? "Pause" : "Play"}</button>
      </div>
      <div className="lane-scene" aria-hidden="true">
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <linearGradient id="beam"><stop stopColor="#fff" stopOpacity=".42" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </svg>
        <div className="canopy" />
        <div className="lane-row">
          {bays.map((b) => (
            <div className="bay" key={b.image}><div className="spot">
              <span className="glow" />
              <Image className="lane-charger" src={b.image} alt="" width={b.w} height={b.h} />
            </div></div>
          ))}
        </div>
        <div className="road" />
        {waves.map((wave, g) => (
          <div className="lane-row wave" key={g}>
            {wave.map(([kind, color], i) => {
              const [px, py] = port[kind];
              const delay = `${(g - waves.length) * WAVE + (wave.length - 1 - i) * 0.08}s`;
              return (
                <div className="bay" key={i}><div className="spot" style={{ "--d": delay, "--from": [14, 38, 26][(i + g) % 3] } as React.CSSProperties}>
                  <div className="car">
                    <div className="nod"><Vehicle kind={kind} color={color} /></div>
                    <svg className="cable" viewBox="0 0 422 240">
                      <path pathLength={1} d={`M326 118C326 186 ${px + 46} ${py + 158} ${px} ${py + 120}`} />
                      <circle cx={px} cy={py + 120} r="6" />
                    </svg>
                    <span className="meter"><i /><b /></span>
                  </div>
                </div></div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
