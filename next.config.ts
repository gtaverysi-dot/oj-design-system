import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Images moved into public/assets (Nov 30, 2026). Keep the old URLs working
  // for apps and docs that still download from them.
  async redirects() {
    return [
      // The logo is an SVG now; the PNG is gone.
      { source: "/brand/onlinejobs-logo.png", destination: "/assets/brand/onlinejobs-logo.svg", permanent: true },
      { source: "/brand/:file*", destination: "/assets/brand/:file*", permanent: true },
      { source: "/illustrations/:file*", destination: "/assets/illustrations/:file*", permanent: true },
      { source: "/pricing/company-logos.png", destination: "/assets/pricing/company-logos.png", permanent: true },
      { source: "/pricing/guarantee-badge.png", destination: "/assets/pricing/guarantee-badge.png", permanent: true },
    ]
  },
}

export default nextConfig
