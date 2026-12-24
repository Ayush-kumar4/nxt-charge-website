import type { NextConfig } from "next";

const config: NextConfig = {
  images: { unoptimized: true }, // images in /public are already sized WebP
  poweredByHeader: false,
};
export default config;
