import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://fibroniq.net";
  const pages = [
    "",
    "/a-propos",
    "/nos-poles",
    "/contracting",
    "/technical-solutions",
    "/expertises",
    "/methodologie",
    "/engagements",
    "/references",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
  ];
  return pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
}
