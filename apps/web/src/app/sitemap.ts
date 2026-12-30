import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://sahanbyte.com";
  const routes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/portfolio",
    "/products",
    "/team",
    "/careers",
    "/insights",
    "/contact",
    "/get-a-quote",
    "/faq",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
