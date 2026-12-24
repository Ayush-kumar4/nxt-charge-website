"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MenuProduct } from "@/lib/seo";
import { nav } from "@/lib/site";
import { HomeIcon } from "./HomeIcon";
import { Logo } from "./Logo";

export function Header({ products }: { products: MenuProduct[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false); // full-screen menu on phones and tablets
  const [mega, setMega] = useState(false); // product panel on wide screens
  const header = useRef<HTMLElement>(null);
  const timer = useRef(0);

  useEffect(() => { setOpen(false); setMega(false); }, [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open && !mega) return;
    const close = () => { setOpen(false); setMega(false); };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) close(); };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => { removeEventListener("keydown", onKey); removeEventListener("pointerdown", onDown); };
  }, [open, mega]);

  // A short delay stops the panel from flickering as the mouse passes by.
  const hover = (on: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMega(on), on ? 90 : 180);
  };
  const go = () => { clearTimeout(timer.current); setOpen(false); setMega(false); };

  return (
    <header className="header" ref={header}>
      <div className="wrap header-in">
        <Link href="/" aria-label="NXT CHARGE home" onClick={go}><Logo onDark /></Link>
        {path !== "/" && <Link href="/" className="home-btn" aria-label="Home"><HomeIcon /></Link>}
        <button className={open ? "menu-btn on" : "menu-btn"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <span className="bars" aria-hidden="true"><i /><i /><i /></span>{open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {nav.map((n) => {
            const link = <Link className="nav-link" href={n.href} onClick={go} aria-current={(n.href === "/" ? path === "/" : path.startsWith(n.href)) ? "page" : undefined}>{n.label}</Link>;
            if (n.href !== "/products") return <div className="nav-item" key={n.href}>{link}</div>;
            return (
              <div className={mega ? "nav-item has-mega on" : "nav-item has-mega"} key={n.href} onPointerEnter={hover(true)} onPointerLeave={hover(false)}
                onBlur={(e) => { if (mega && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMega(false); }}>
                {link}
                <button className="mega-btn" aria-expanded={mega} aria-controls="mega" aria-label="Show all chargers" onClick={(e) => { clearTimeout(timer.current); setMega((e.nativeEvent as PointerEvent).pointerType === "mouse" || !mega); }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div id="mega" className="mega">
                  <ul>
                    {products.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} onClick={go}>
                          <span className="mega-img"><Image src={p.image} alt="" width={p.size[0]} height={p.size[1]} /></span>
                          <span><b className="model">{p.name}</b><small>{p.variant}</small><em>{p.kw} kW</em></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
          <Link href="/contact" className="btn btn-lime" onClick={go}>Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
