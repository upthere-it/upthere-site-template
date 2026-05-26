import type { MetadataRoute } from "next";

// TODO: aggiornare con il dominio e le pagine reali del progetto
const BASE_URL = "https://TODO.it";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/it`, lastModified: new Date(), priority: 1.0 },
    // TODO: aggiungere le pagine del progetto
  ];
}
