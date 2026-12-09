import type { MetadataRoute } from "next";
import { sectors } from "@/lib/content";

const base = "https://capitalcorplimited.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/sectors", "/portfolio", "/services", "/currency-converter", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p ? 0.7 : 1 })),
    ...sectors.map((s) => ({ url: `${base}/sectors/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
