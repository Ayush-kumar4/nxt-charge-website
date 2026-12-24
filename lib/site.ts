const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "NXT CHARGE",
  /** Set NEXT_PUBLIC_SITE_URL once the final domain is live. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  description:
    "AC and DC EV chargers from 3.3 kW to 480 kW, ready-to-deploy charging hubs and a cloud platform to run them.",
  catalogue: "/NXT-CHARGE-Product-Catalogue.pdf",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/nxt-hyphen", label: "Charging hubs" },
  { href: "/nxt-cloud", label: "NXT Cloud" },
  { href: "/about", label: "About" },
];

export const effects = {
  /** The mirrored glass behind the pages that wobbles under the mouse. Set to false for plain colours. */
  glassBackground: true,
};
