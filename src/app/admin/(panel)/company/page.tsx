import CompanyForm, { CompanyData } from "./_components/CompanyForm";
import { readLocalCompany } from "@/lib/local-data";

export const dynamic = "force-dynamic";

const CONTENT_API_URL = process.env.CONTENT_API_URL;

const EMPTY_COMPANY: CompanyData = {
  tagline: "",
  telefoni: [],
  emails: [],
  indirizzo: "",
  social: { instagram: "", facebook: "", linkedin: "" },
  copyright: "",
};

// Normalizza preservando TUTTI i campi (incl. indirizzo e social.linkedin),
// che prima venivano scartati in lettura → campo vuoto nel backoffice.
function normalizeCompany(src: Partial<CompanyData>): CompanyData {
  const social = (src.social ?? {}) as CompanyData["social"];
  return {
    tagline: (src.tagline as string) ?? "",
    telefoni: Array.isArray(src.telefoni) ? (src.telefoni as string[]) : [],
    emails: Array.isArray(src.emails) ? (src.emails as string[]) : [],
    indirizzo: (src.indirizzo as string) ?? "",
    social: {
      instagram: social?.instagram ?? "",
      facebook: social?.facebook ?? "",
      linkedin: social?.linkedin ?? "",
    },
    copyright: (src.copyright as string) ?? "",
  };
}

async function getCompany(): Promise<{ data: CompanyData; error: string | null }> {
  if (CONTENT_API_URL) {
    try {
      const res = await fetch(`${CONTENT_API_URL}/api/v1/company`, { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as Partial<CompanyData>;
        return { data: normalizeCompany(json), error: null };
      }
    } catch {
      // Cade al fallback locale
    }
  }

  try {
    const local = await readLocalCompany();
    return { data: normalizeCompany(local as Partial<CompanyData>), error: null };
  } catch {
    return { data: EMPTY_COMPANY, error: null };
  }
}

export default async function AdminCompanyPage() {
  const { data, error } = await getCompany();

  return (
    <div className="p-8">
      <div className="mb-8 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-primary">Dati Aziendali</h1>
        <p className="text-sm text-gray-500 mt-1">
          Informazioni di contatto visualizzate nel footer e nelle pagine del sito.
        </p>
      </div>

      {error && (
        <div className="max-w-3xl mx-auto mb-6">
          <p className="text-sm text-error border border-error/30 bg-error/5 px-4 py-3">
            {error}
          </p>
        </div>
      )}

      <div className="max-w-3xl mx-auto">
        <CompanyForm initialData={data} />
      </div>
    </div>
  );
}
