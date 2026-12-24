import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/products", "/nxt-hyphen", "/nxt-cloud", "/about", "/contact", ...products.map((p) => `/products/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
