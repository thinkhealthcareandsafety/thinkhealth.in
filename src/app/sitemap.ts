import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { cities } from "@/lib/cities";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core: [string, number][] = [
    ["/", 1],
    ["/trainings", 0.9],
    ["/safety-packages", 0.9],
    ["/about-us", 0.8],
    ["/solutions", 0.8],
    ["/daily-drill", 0.7],
    ["/gallery", 0.7],
    ["/customer-reviews", 0.7],
    ["/contact-us", 0.8],
    ["/privacy-policy", 0.2],
    ["/terms-of-services", 0.2],
    ["/returns-and-refunds", 0.2],
  ];
  return [
    ...core.map(([p, priority]) => ({ url: site.url + p, lastModified: now, priority })),
    ...cities.map((c) => ({ url: `${site.url}/cpr-training/${c.slug}`, lastModified: now, priority: 0.8 })),
  ];
}
