import type { MetadataRoute } from "next";

const BASE = "https://shaun-barry-portfolio.vercel.app";
const routes = [
  "",
  "/case-studies",
  "/mortgageeval",
  "/mortgage-ai-eval",
  "/mortgage-advice-eval",
  "/loan-estimate-advisor",
  "/lender-ai-roadmap",
  "/bot-dashboard-design",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: BASE + r, lastModified: new Date("2026-12-14") }));
}
