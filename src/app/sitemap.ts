import type { MetadataRoute } from "next";
import { ALL_WILAYAH } from "@/lib/kalimantan-data";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: `${siteConfig.siteUrl}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1.0,
  };

  const regionEntries: MetadataRoute.Sitemap = ALL_WILAYAH.map((wilayah) => ({
    url: `${siteConfig.siteUrl}/wilayah/${wilayah.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: wilayah.type === "province" ? 0.85 : 0.8,
  }));

  return [homeEntry, ...regionEntries];
}
