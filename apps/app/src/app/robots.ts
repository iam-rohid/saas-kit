import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: "https://postmind.app",
    sitemap: "https://postmind.app/sitemap.xml",
  };
}
