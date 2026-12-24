import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, ProductCard } from "@/components/parts";
import { productBySlug, products } from "@/lib/products";
import { JsonLd, abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.name} ${p.variant}, ${p.kw} kW`, path: `/products/${p.slug}`, image: p.slug, imageAlt: `${p.name} ${p.variant}`,
    description: `${p.summary} Up to ${p.kw} kW, ${p.input} input, ${p.ip}. See features and full specifications.`,
  });
}

export default async function ProductPage({ params }: Props) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const related = [...products].filter((o) => o.slug !== p.slug)
    .sort((a, b) => Number(b.name === p.name) - Number(a.name === p.name) || Math.abs(Math.log(a.kw / p.kw)) - Math.abs(Math.log(b.kw / p.kw))).slice(0, 3);
  const ld = {
    "@type": "Product", "@id": abs(`/products/${p.slug}#product`), name: `${p.name} ${p.variant}`, description: p.summary, sku: p.slug, url: abs(`/products/${p.slug}`),
    image: [abs(p.image), abs(`/og/${p.slug}.jpg`)], brand: { "@type": "Brand", name: site.name }, category: "EV charger",
    additionalProperty: p.specs.flatMap((s) => s.rows.map(([name, value]) => ({ "@type": "PropertyValue", name: `${s.title}: ${name}`, value }))),
  };
  return (
    <>
      <section className="product">
        <div className="wrap product-in">
          <div className="product-img"><Image src={p.image} alt={`${p.name} ${p.variant}`} width={p.size[0]} height={p.size[1]} priority /></div>
          <div>
            <Crumbs here={p.name} parent={{ href: "/products", label: "Chargers" }} />
            <h1><span className="model">{p.name}</span><small>{p.variant}</small></h1>
            <p>{p.summary}</p>
            <dl className="highlights">{p.highlights.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="btns">
              <Link href={`/contact?product=${p.slug}`} className="btn btn-lime">Ask about this charger</Link>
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
      <JsonLd data={ld} />
    </>
  );
}
