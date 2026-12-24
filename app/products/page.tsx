import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHead } from "@/components/parts";
import { ProductBrowser } from "@/components/ProductBrowser";
import { power } from "@/lib/power";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "EV chargers",
  description: "Compare NXT CHARGE portable, AC, DC fast and universal EV chargers from 3.3 kW to 480 kW.",
  alternates: { canonical: "/products" },
};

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
                  <th scope="row"><Link href={`/products/${p.slug}`}><span className="power" style={power(p.kw)}>{p.name}</span></Link><small>{p.variant}</small></th>
                  <td>{p.category}</td><td>{p.kw} kW</td><td>{p.connector}</td><td>{p.input}</td><td>{p.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a className="link" href={site.catalogue} download>Download the full catalogue (PDF, 6 MB)</a>
      </section>
      <Cta />
    </>
  );
}
