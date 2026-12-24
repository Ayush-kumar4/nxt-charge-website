"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { HomeIcon } from "./HomeIcon";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-in">
        <Link href="/" aria-label="NXT CHARGE home"><Logo onDark /></Link>
        {path !== "/" && <Link href="/" className="home-btn" aria-label="Home"><HomeIcon /></Link>}
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={(n.href === "/" ? path === "/" : path.startsWith(n.href)) ? "page" : undefined}>{n.label}</Link>
          ))}
          <Link href="/contact" className="btn btn-lime">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
