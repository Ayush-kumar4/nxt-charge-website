import Link from "next/link";
import { products } from "@/lib/products";
import { contact, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-brand">
          <Logo onDark />
          <p>EV charging hardware, software and infrastructure.</p>
          {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          {contact.phone && <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>}
          {contact.address && <address>{contact.address}</address>}
        </div>
        <nav aria-label="Products">
          <h2>Products</h2>
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`}>{p.name} {p.variant.replace(/ (Portable )?Charger|DC Fast Charger, /g, "").replace(",", "")}</Link>
          ))}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/nxt-hyphen">Charging hubs</Link>
          <Link href="/nxt-cloud">NXT Cloud</Link>
          <Link href="/contact">Contact</Link>
          <a href={site.catalogue} download>Catalogue (PDF, 6 MB)</a>
        </nav>
      </div>
      <p className="wrap footer-legal">© {new Date().getFullYear()} NXT CHARGE</p>
    </footer>
  );
}
