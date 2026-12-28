import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/loan-estimate-advisor", destination: "/loanestimatecheck", permanent: true },
      { source: "/videos/loan-estimate-advisor-explainer.mp4", destination: "/videos/loanestimatecheck-demo-explainer.mp4", permanent: true },
      { source: "/videos/loan-estimate-advisor-poster.webp", destination: "/videos/loanestimatecheck-demo-poster.webp", permanent: true },
      { source: "/videos/clearestimate-explainer.mp4", destination: "/videos/loanestimatecheck-explainer.mp4", permanent: true },
      { source: "/videos/clearestimate-poster.webp", destination: "/videos/loanestimatecheck-poster.webp", permanent: true },
    ];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
