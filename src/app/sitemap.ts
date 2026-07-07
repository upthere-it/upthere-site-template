import type { MetadataRoute } from "next";

// TODO: aggiornare con il dominio e le pagine reali del progetto
const BASE_URL = "https://TODO.it";

// Path pubblici del progetto (senza prefisso locale — localePrefix "as-needed").
// Aggiungere qui ogni pagina del sito.
const ROUTES = [
  "",
  // "/chi-siamo",
  // "/servizi",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    priority: route === "" ? 1.0 : 0.7,
  }));
}
