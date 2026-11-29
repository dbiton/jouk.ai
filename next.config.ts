import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // build plain static files into out/, which GitHub Pages can serve
  output: "export",
};

export default nextConfig;
