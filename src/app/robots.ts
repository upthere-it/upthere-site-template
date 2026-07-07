import type { MetadataRoute } from "next";

// TODO: aggiornare con il dominio reale del progetto
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api"],
    },
    sitemap: "https://TODO.it/sitemap.xml",
  };
}
