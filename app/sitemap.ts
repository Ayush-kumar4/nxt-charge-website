import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { abs } from "@/lib/seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, string[]][] = [
    ["", ["/images/guide.webp", "/images/about.webp"]],
    ["/products", products.map((p) => p.image)],
    ["/nxt-hyphen", ["/images/hyphen.webp", "/images/floor.webp"]],
    ["/nxt-cloud", ["/images/software-laptop.webp"]],
    ["/about", ["/images/about.webp"]],
    ["/contact", []],
    ...products.map((p): [string, string[]] => [`/products/${p.slug}`, [p.image]]),
  ];
  return pages.map(([path, images]) => ({ url: abs(path), images: images.map(abs) }));
}
