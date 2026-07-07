import itMessages from "../../messages/it.json";

const BASE = process.env.CONTENT_API_URL;

// TODO: adattare al progetto — aggiungere/rimuovere campi secondo necessità
export interface CompanyData {
  tagline: string;
  telefoni: string[];
  emails: string[];
  indirizzo?: string;
  social: { instagram: string; facebook: string; linkedin?: string };
  copyright: string;
  [key: string]: unknown;
}

// Esempio di interfaccia per entità ricorrenti — adattare al progetto
export interface ServiceItem {
  dbId?: number;
  id: string;
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  label: string;
  detail1Title: string;
  detail1Text: string;
  detail2Title: string;
  detail2Text: string;
  detail3Title?: string;
  detail3Text?: string;
  image: string;
  imageAlt: string;
  heroImage: string;
  heroImageAlt: string;
}

export interface SeoData {
  metaTitle?: string;
  metaDescription?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
  canonicalUrl?: string;
}

async function fetchOrNull<T>(path: string, tags?: string[]): Promise<T | null> {
  if (!BASE) return null;
  try {
    const res = await fetch(`${BASE}${path}`, { next: { revalidate: 60, tags } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// Deep-merge: i contenuti dal backend (override) vincono, ma le chiavi mancanti
// — anche annidate o nuove — ricadono sui default bundlati. Evita MISSING_MESSAGE
// quando il DB è stato seedato prima di aggiungere una chiave in messages/it.json.
function deepMerge(base: unknown, override: unknown): unknown {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base) && Array.isArray(override)) {
    return override.map((item, i) => deepMerge(base[i], item));
  }
  if (
    base &&
    override &&
    typeof base === "object" &&
    typeof override === "object" &&
    !Array.isArray(base) &&
    !Array.isArray(override)
  ) {
    const b = base as Record<string, unknown>;
    const o = override as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const k of new Set([...Object.keys(b), ...Object.keys(o)])) {
      out[k] = deepMerge(b[k], o[k]);
    }
    return out;
  }
  return override;
}

export async function getMessages(
  locale: string
): Promise<Record<string, unknown>> {
  const api = await fetchOrNull<Record<string, unknown>>(
    `/api/v1/messages/${locale}`,
    ["messages"]
  );
  if (api) {
    return deepMerge(itMessages, api) as Record<string, unknown>;
  }
  return itMessages as Record<string, unknown>;
}

export async function getCompany(): Promise<CompanyData | null> {
  return fetchOrNull<CompanyData>("/api/v1/company", ["company"]);
}

export async function getServicesFromApi(): Promise<ServiceItem[] | null> {
  return fetchOrNull<ServiceItem[]>("/api/v1/services", ["services"]);
}

export async function getSeoFromApi(): Promise<Record<string, SeoData> | null> {
  return fetchOrNull<Record<string, SeoData>>("/api/v1/seo", ["seo"]);
}
