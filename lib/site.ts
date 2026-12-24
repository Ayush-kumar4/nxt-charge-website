/**
 * WEBSITE ADDRESS: once the domain is live, type it here, for example "https://www.yourdomain.com" (no slash at the end).
 * The sitemap, search results and link previews all read it from this one place.
 */
const address: string = "";

/** The code Google Search Console gives you to prove the site is yours (only the part inside content="..."). */
export const googleVerification: string = "";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "NXT CHARGE",
  url: address || process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  description:
    "AC and DC EV chargers from 3.3 to 480 kW for scooters, three-wheelers and cars, plus ready-to-deploy charging hubs and a cloud platform to run them.",
  catalogue: "/NXT-CHARGE-Product-Catalogue.pdf",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/nxt-hyphen", label: "Charging hubs" },
  { href: "/nxt-cloud", label: "NXT Cloud" },
  { href: "/about", label: "About" },
];
