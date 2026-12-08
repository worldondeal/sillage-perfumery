import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Portfolio #1 is a static website → export to pure HTML/CSS/JS
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
