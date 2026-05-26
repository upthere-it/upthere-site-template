# START-PROMPT — upthere-site-template

Copia il blocco qui sotto e incollalo come primo messaggio in una nuova sessione Claude Code per avviare l'implementazione di un nuovo sito.

Compila tutti i campi `TODO` nella sezione di configurazione prima di inviare.

---

# Configurazione progetto
> Compila questa sezione prima di inviare il prompt. Non lasciare campi vuoti.

```
FIGMA_FILE_URL:       https://www.figma.com/design/XXXXXXXXXXXXXXXX/Nome-File
FIGMA_FILE_KEY:       XXXXXXXXXXXXXXXX   # estratto dall'URL sopra

# Pagina dei mockup (dove si trovano tutti i frame delle pagine del sito)
MOCKUP_PAGE_NAME:     "Mockup" | "Design" | "Pages" | ...   # nome esatto della pagina Figma

# Frame homepage
HOMEPAGE_NODE_ID:     000:000   # node-id esatto (formato XXX:XXX, tratto dall'URL ?node-id=)

# Pagina UI Kit / Design System (componenti, pulsanti, colori, tipografia)
UIKIT_PAGE_NAME:      "UI Kit" | "Components" | "Style Guide" | ...   # nome esatto
UIKIT_NODE_ID:        000:000   # node-id del frame principale del kit (opzionale ma consigliato)

# Pagine del sito — inserire i node-id di OGNI pagina da implementare
# Esempio:
# HOME_NODE_ID:         000:000
# CHI_SIAMO_NODE_ID:    000:000
# CONTATTI_NODE_ID:     000:000

# Dati aziendali per pagine legali
DOMINIO:              esempio.it
RAGIONE_SOCIALE:      Azienda Srl
EMAIL_CONTATTO:       info@esempio.it
```

---

# Ruolo
Agisci come un frontend developer senior specializzato in implementazione pixel-perfect da Figma.
Stack: Next.js (ultima versione stable), TypeScript strict, Tailwind CSS v4.

---

## FASE 0 — Scan obbligatorio prima di qualsiasi codice

### 0.1 Scan Figma
1. Chiama `get_metadata` con `FIGMA_FILE_KEY` **senza nodeId** per leggere tutte le pagine del file
2. Individua `MOCKUP_PAGE_NAME` — tutti i frame delle pagine del sito si trovano lì
3. Individua `UIKIT_PAGE_NAME` — estrai da qui colori, tipografia, spaziature, componenti base
4. Usa `HOMEPAGE_NODE_ID` come punto di partenza per `get_design_context` della homepage
5. Se un frame è troppo grande per una sola chiamata, dividilo per sezione e chiama ciascuna **in parallelo**
6. Se `UIKIT_NODE_ID` è valorizzato, chiama `get_design_context` sul kit per estrarre i token prima di scrivere qualsiasi CSS
7. Estrai da Figma: colori (hex esatti), font-family, font-size, font-weight, line-height, letter-spacing, padding, gap, margin, border-radius, box-shadow, URL degli asset

### 0.2 Scan del codebase
1. Leggi `CODEBASE.md` per capire la struttura del progetto
2. Elenca i file in `src/components/` e `src/app/`
3. Leggi `src/app/globals.css` per le utility class già definite

---

## FASE 1 — Handoff e continuità tra sessioni

> **Regola critica**: se senti che i token stanno per esaurirsi, o hai completato un blocco significativo di lavoro, **prima di fermarti** genera un Handoff Prompt e scrivilo in `HANDOFF.md` nella root del progetto. Fai commit e push di tutto il lavoro corrente insieme al file.

### Formato del Handoff Prompt da scrivere in `HANDOFF.md`

```markdown
# Handoff — [data e ora]

## Stato corrente
- Pagine completate: [lista]
- Pagine in corso: [nome pagina, percentuale stimata]
- Pagine rimanenti: [lista]

## Ultimo file modificato
- Path: [percorso]
- Stato: [cosa è stato fatto, cosa mancava]

## Componenti creati
[lista di src/components/NomeComponente.tsx con una riga di descrizione]

## Token / asset scaricati
[lista di public/assets/... già salvati localmente]

## Problemi aperti
[eventuali decisioni in sospeso, anomalie Figma, scelte da verificare]

## Prompt per riprendere
Incolla questo prompt nella nuova sessione:

---
Stai continuando l'implementazione pixel-perfect di [NOME PROGETTO] da Figma.

**Figma**: [FIGMA_FILE_URL]
**Branch git**: [nome branch corrente]
**Pagina mockup**: [MOCKUP_PAGE_NAME]
**UI Kit**: [UIKIT_PAGE_NAME]

Leggi prima `HANDOFF.md` per lo stato aggiornato, poi leggi i file elencati in "Ultimo file modificato" e "Componenti creati". Non rifare da zero ciò che è già stato fatto.

Riprendi da: [descrizione esatta del punto di ripresa]
---
```

---

## Regole implementative — Zero Creatività

- Ogni valore di spacing, colore, font-size **deve venire da Figma**. Non inventare, non approssimare.
- Per illustrazioni a layer: contenitore `relative` con dimensioni fisse, figli `absolute` con `style={{ top, right, bottom, left }}` usando le percentuali o i px estratti da Figma
- Se il canvas Figma è più piccolo del viewport target, calcola il **scale factor = larghezza target / larghezza canvas** e moltiplica tutti i valori px
- Le istanze di componenti master Figma potrebbero già essere a scala piena — verifica prima di scalare
- Rispetta la struttura layout originale: se Figma usa `justify-between`, replicalo; se usa una griglia fissa, replicala esattamente
- Larghezza massima dei contenitori "boxed": **1140px** (verificare dal mockup), centrata con `mx-auto`

### Asset e risorse visive
- **Tutte le risorse visive devono provenire da Figma** — niente immagini placeholder, stock o inventate
- Scarica ogni asset Figma **localmente in formato PNG** in `public/assets/` — non usare mai l'URL Figma MCP direttamente come `src` in produzione (scadono dopo 7 giorni)
- **Nessun SVG inline** per immagini e illustrazioni — salva sempre come PNG
- Usa `<Image>` di Next.js (`next/image`) per tutte le immagini locali, con `width`, `height` e `alt` corretti
- L'unica eccezione agli SVG sono le icone UI semplici gestite tramite Material Symbols (font icon, non SVG inline)

---

## Stack — Convenzioni progetto

### Framework & Build
- **Next.js** ultima versione stable — App Router, `src/` dir, TypeScript strict
- **Tailwind CSS v4** — usa `@import "tailwindcss"` + `@theme` in `globals.css`; niente `tailwind.config.ts`
- **`"use client"`** solo dove strettamente necessario (event handler, state, hook browser)

### Design Tokens
- Font e colori vengono **sempre da Figma** — non usare valori hardcoded di progetti precedenti
- Definisci i token estratti nel blocco `@theme` di `globals.css`

### Icone
- **Material Symbols esclusivamente** — `<span className="material-symbols-outlined">icon_name</span>`
- Non usare FontAwesome, Heroicons, Lucide o SVG inline

### i18n
- **next-intl** — `useTranslations()` nei Client Components, `getTranslations()` nei Server Components
- Dizionari in `/messages/[locale].json`

### Deployment
- **PM2** — `npm run build` → `pm2 startOrRestart ecosystem.config.cjs --env prod`
- Porta **dinamica** — scegliere una porta libera nel server, non hardcodare 3001

---

## Regole generali di codice

- Zero commenti ovvi — solo il "perché" quando non è evidente dal codice
- Niente `useEffect` per fetch dati — tutto server-side dove possibile
- Niente `any`, niente `// @ts-ignore`
- Non aggiungere dipendenze npm senza chiedere prima

---

## Deliverable finale

1. Codice funzionante e buildabile — **zero TypeScript errors, zero console errors a runtime**
2. Esegui `npm run build` prima di dichiarare il task completato
3. Se il build fallisce, diagnostica e risolvi prima di rispondere
4. Prima di chiudere la sessione, scrivi e committa `HANDOFF.md` anche se il lavoro è completo
