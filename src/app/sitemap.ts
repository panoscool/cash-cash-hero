import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://cchero.net",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
      images: ["https://cchero.net/logo.png"],
    },
    {
      url: "https://cchero.net/privacy",
      lastModified: "2025-05-05",
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: "https://cchero.net/sign-in",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "https://cchero.net/sign-up",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "https://cchero.net/forgot-password",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "https://cchero.net/reset-password",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
