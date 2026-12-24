import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { JsonLd, abs } from "@/lib/seo";
import { ChargeArt } from "./Art";
import { HomeIcon } from "./HomeIcon";

/** Diagonal bars from the side panels of the chargers. */
export const Slashes = () => <span className="slashes" aria-hidden="true"><i /><i /><i /><i /></span>;

/** Path back to the home page, shown at the top of every inner page. */
export function Crumbs({ here, parent }: { here: string; parent?: { href: string; label: string } }) {
  const trail = [{ label: "Home", href: "" }, ...(parent ? [parent] : []), { label: here, href: undefined }];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/"><HomeIcon />Home</Link>
      {parent && <Link href={parent.href}>{parent.label}</Link>}
      <span aria-current="page">{here}</span>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.label, ...(t.href !== undefined && { item: abs(t.href) }) })) }} />
    </nav>
  );
}

export function PageHead({ title, lead, image, here }: { title: React.ReactNode; lead: string; here: string; image?: string }) {
  return (
    <section className={image ? "pagehead has-img" : "pagehead"} style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <div className="wrap"><Crumbs here={here} /><h1>{title}</h1><p>{lead}</p>{!image && <ChargeArt />}</div>
    </section>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/products/${p.slug}`} className="card">
      <span className="card-img"><Image src={p.image} alt={`${p.name} ${p.variant}`} width={p.size[0]} height={p.size[1]} /></span>
      <span className="card-body">
        <b className="model">{p.name}</b>
        <span>{p.variant}</span>
        <span className="card-meta"><strong>{p.kw} kW</strong><span>{p.connector}</span></span>
      </span>
    </Link>
  );
}

export function Cta({ title = <>Tell us about <em className="script">your site</em></> as React.ReactNode, text = "Share the vehicles you serve and the power you have available. We’ll help you choose the chargers." }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <div><h2>{title}</h2><p>{text}</p></div>
        <Link href="/contact" className="btn btn-dark">Get a quote</Link>
      </div>
    </section>
  );
}
