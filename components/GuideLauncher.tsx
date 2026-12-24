"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Finder } from "./Finder";

/** Floating avatar that opens the product finder. Hidden while the hero guide is on screen. */
export function GuideLauncher() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(path === "/");
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    const hero = document.getElementById("guide-hero");
    if (!hero) { setHeroVisible(false); return; }
    const io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  if (heroVisible || path === "/contact") return null; // never cover the form
  return (
    <div className="launcher">
      {open && (
        <div className="launcher-panel" id="guide-panel" role="dialog" aria-label="NXT Guide product finder">
          <Finder onNavigate={() => setOpen(false)} />
        </div>
      )}
      <button ref={button} className={open ? "launcher-btn open" : "launcher-btn"} aria-label={open ? "Close NXT Guide" : "Find my charger"} aria-expanded={open} aria-controls="guide-panel" onClick={() => setOpen(!open)}>
        <Image src="/images/guide-face.webp" alt="" width={56} height={56} />
        <span>{open ? "Close" : "Find my charger"}</span>
      </button>
    </div>
  );
}
