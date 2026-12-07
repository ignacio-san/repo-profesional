import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  // Sin el botón "N" de desarrollo: la vista local se ve igual que el sitio publicado.
  devIndicators: false,
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
