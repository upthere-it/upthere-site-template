import content from "@/data/site-content.json";
import type { SeoData } from "./content-api";
import { getSeoFromApi } from "./content-api";
import { readSiteContent } from "./local-data";

export type { SeoData };
export type SiteContent = typeof content;

export function getSiteContent(): SiteContent {
  return content;
}

// TODO: aggiungere funzioni get* per le entità del progetto (es. getServices, getProducts)
// Seguire il pattern hybrid: prima prova API backend, poi fallback a file locale

async function getPageSeoLocalDynamic(pageKey: string): Promise<SeoData | null> {
  try {
    const data = await readSiteContent();
    const pages = data.pages as Record<string, { seo: SeoData }>;
    return pages[pageKey]?.seo ?? null;
  } catch {
    const pages = content.pages as Record<string, { seo: SeoData }>;
    return pages[pageKey]?.seo ?? null;
  }
}

export async function getPageSeo(pageKey: string): Promise<SeoData | null> {
  const api = await getSeoFromApi();
  if (api && api[pageKey]) return api[pageKey];
  return getPageSeoLocalDynamic(pageKey);
}

// TODO: aggiungere le pagine del progetto
export const PAGE_KEYS: string[] = [];
