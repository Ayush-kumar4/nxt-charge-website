import type { Metadata } from "next";
import { products } from "./products";
import { site } from "./site";

/** Everything search engines and link previews need for one page. */
export function pageMeta({ title, fullTitle, description, path, image = "home", imageAlt = "NXT CHARGE EV chargers" }: {
  title?: string; fullTitle?: string; description: string; path: string; image?: string; imageAlt?: string;
}): Metadata {
  const shown = fullTitle ?? `${title} | ${site.name}`;
  const images = [{ url: `/og/${image}.jpg`, width: 1200, height: 630, alt: imageAlt }];
  return {
    title: { absolute: shown },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: path, title: shown, description, images },
    twitter: { card: "summary_large_image", title: shown, description, images },
  };
}

/** Facts about a page in the schema.org format that search engines read. */
export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
);

export const abs = (path: string) => `${site.url}${path}`;

/** The small part of the product data that the menu needs. */
export const menuProducts = products.map(({ slug, name, variant, kw, image, size }) => ({ slug, name, variant, kw, image, size }));
export type MenuProduct = (typeof menuProducts)[number];
