import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, ProductCard } from "@/components/parts";
import { LiveType } from "@/components/LiveType";
import { share } from "@/lib/power";
import { productBySlug, products } from "@/lib/products";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  return { title: `${p.name} ${p.variant}, ${p.kw} kW`, description: p.summary, alternates: { canonical: `/products/${p.slug}` } };
}

export default async function ProductPage({ params }: Props) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const related = [...products].filter((o) => o.slug !== p.slug)
    .sort((a, b) => Number(b.name === p.name) - Number(a.name === p.name) || Math.abs(Math.log(a.kw / p.kw)) - Math.abs(Math.log(b.kw / p.kw))).slice(0, 3);
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: `${p.name} ${p.variant}`, description: p.summary,
    image: `${site.url}${p.image}`, brand: { "@type": "Brand", name: site.name }, category: "EV charger",
  };
  return (
    <>
      <section className="product">
        <div className="wrap product-top">
          <Crumbs here={p.name} parent={{ href: "/products", label: "Chargers" }} />
          <h1 style={{ "--n": p.name.length } as React.CSSProperties}><LiveType key={p.slug} words={p.name.split(" ")} from={share(p.kw)} /> <small>{p.variant}</small></h1>
        </div>
        <div className="wrap product-in">
          <div className="product-img"><Image src={p.image} alt={`${p.name} ${p.variant}`} width={p.size[0]} height={p.size[1]} priority /></div>
          <div>
            <p>{p.summary}</p>
            <dl className="highlights">{p.highlights.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="btns">
              <Link href={`/contact?product=${p.slug}`} className="btn btn-dark">Ask about this charger</Link>
              <a href={site.catalogue} download className="btn btn-line">Catalogue (PDF, 6 MB)</a>
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <h2>Features</h2>
        <dl className="features">{p.features.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <section className="section wrap tight">
        <h2>Technical specifications</h2>
        <div className="specs">
          {p.specs.map((s) => (
            <div key={s.title}><h3>{s.title}</h3><dl>{s.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
          ))}
        </div>
      </section>
      <section className="section wrap tight">
        <h2>Compare with</h2>
        <div className="grid three">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
