const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "NXT CHARGE",
  /** Set NEXT_PUBLIC_SITE_URL once the final domain is live. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  description:
    "AC and DC EV chargers from 3.3 kW to 480 kW, ready-to-deploy charging hubs and a cloud platform to run them.",
  catalogue: "/NXT-CHARGE-Product-Catalogue.pdf",
};

/**
 * Public contact details. Anything left empty is hidden across the site.
 * whatsapp: digits only with country code, for example "919876543210".
 */
export const contact = { email: "", phone: "", whatsapp: "", address: "" };

export const hasContact = Boolean(contact.email || contact.whatsapp);

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/nxt-hyphen", label: "Charging hubs" },
  { href: "/nxt-cloud", label: "NXT Cloud" },
  { href: "/about", label: "About" },
];
