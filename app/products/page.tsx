import type { Metadata } from "next";
import { JsonLd, abs, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Cta, PageHead } from "@/components/parts";
import { ProductBrowser } from "@/components/ProductBrowser";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "AC, DC and universal EV chargers, 3.3 to 480 kW",
  description: "Compare eight NXT CHARGE EV chargers: portable, wall-mounted AC, DC fast and universal, with Type 2, CCS2, Type 6 and Type 7 connectors.",
  path: "/products"
});

export default function Products() {
  return (
    <>
      <PageHead here="Chargers" title={<>Meet the <em className="script">chargers</em></>} lead="Eight models for two-wheelers, three-wheelers and cars, from portable units to 480 kW." />
      <section className="section wrap"><ProductBrowser /></section>
      <section className="section wrap tight">
        <h2>Compare <em className="script">the range</em></h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Charger comparison table">
          <table>
            <thead><tr><th>Model</th><th>Category</th><th>Max output</th><th>Connector</th><th>Input</th><th>IP</th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.slug}>
                  <th scope="row"><Link href={`/products/${p.slug}`}>{p.name}</Link><small>{p.variant}</small></th>
                  <td>{p.category}</td><td>{p.kw} kW</td><td>{p.connector}</td><td>{p.input}</td><td>{p.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a className="link" href={site.catalogue} download>Download the full catalogue (PDF, 6 MB)</a>
      </section>
      <Cta />
      <JsonLd data={{ "@type": "ItemList", name: "NXT CHARGE EV chargers", itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `${p.name} ${p.variant}`, url: abs(`/products/${p.slug}`) })) }} />
    </>
  );
}
