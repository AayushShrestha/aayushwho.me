import type { MetadataRoute } from "next";
import { liveBits, SITE } from "@/lib/bits";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: "daily", priority: 1 },
    { url: `${SITE}/bits`, changeFrequency: "weekly", priority: 0.8 },
    ...liveBits().map((b) => ({ url: `${SITE}/${b.slug}`, lastModified: b.published, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE}/lnbf`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
