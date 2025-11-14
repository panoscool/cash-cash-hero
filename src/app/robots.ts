import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/privacy",
        "/sign-up",
        "/sign-in",
        "/forgot-password",
        "/reset-password",
      ],
      disallow: ["/dashboard", "/groups", "/settings"],
    },
    sitemap: "https://cchero.net/sitemap.xml",
  };
}
