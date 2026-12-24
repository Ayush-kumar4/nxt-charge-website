import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

/** Diagonal bars from the side panels of the chargers. */
export const Slashes = () => <span className="slashes" aria-hidden="true"><i /><i /><i /><i /></span>;

export function PageHead({ title, lead, image }: { title: React.ReactNode; lead: string; image?: string }) {
  return (
    <section className={image ? "pagehead has-img" : "pagehead"} style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <div className="wrap"><h1>{title}</h1><p>{lead}</p></div>
    </section>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/products/${p.slug}`} className="card">
      <span className="card-img"><Image src={p.image} alt="" width={p.size[0]} height={p.size[1]} /></span>
      <span className="card-body">
        <b className="mich">{p.name}</b>
        <span>{p.variant}</span>
        <span className="card-meta"><strong>{p.kw} kW</strong><span>{p.connector}</span></span>
      </span>
    </Link>
  );
}

export function Cta({ title = "Tell us about your site", text = "Share the vehicles you serve and the power you have available. We’ll help you choose the chargers." }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <div><h2>{title}</h2><p>{text}</p></div>
        <Link href="/contact" className="btn btn-dark">Get a quote</Link>
      </div>
    </section>
  );
}
