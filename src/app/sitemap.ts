import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/lib/company";
import { getAllProperties } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const properties = getAllProperties();
  const staticPaths = [
    "",
    "/properties",
    "/regions",
    "/services",
    "/about",
    "/sell",
    "/contact",
    "/privacy",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        changeFrequency: path === "" || path === "/properties" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : path === "/properties" ? 0.9 : 0.7,
      });
    }
    for (const property of properties) {
      entries.push({
        url: `${SITE_URL}/${locale}/properties/${property.slug}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
