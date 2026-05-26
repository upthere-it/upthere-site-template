# upthere-site-template

Boilerplate per siti web Upthere: Next.js 16, Tailwind CSS v4, next-intl, backend Express + SQLite, admin panel.

## Setup rapido

1. Compilare i `TODO` in `src/app/globals.css` (colori e font da Figma)
2. Compilare i `TODO` in `src/app/[locale]/layout.tsx` (metadata, JSON-LD)
3. Creare `.env.local` partendo da `.env.example` (scegliere porte libere per il server)
4. Aggiornare `ecosystem.config.cjs` con nome progetto e porte scelte
5. Popolare `messages/it.json` con le chiavi del progetto
6. Aggiornare `PAGE_KEYS`/`PAGE_LABELS` in:
   - `src/app/admin/(panel)/content/page.tsx`
   - `src/app/admin/(panel)/content/[page]/page.tsx`
   - `src/app/admin/(panel)/seo/page.tsx`
   - `src/lib/site-content.ts`

## Avvio sviluppo

```bash
npm install
npm run dev
```

Backend (in un terminale separato):

```bash
cd backend
npm install
node server.js
```

## Figma workflow

Vedere `CODEBASE.md` sezione 9. Usare `docs/START-PROMPT.md` come prompt iniziale per Claude Code.

## Deploy (PM2)

```bash
npm run deploy
```
