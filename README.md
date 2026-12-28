# AG Innsbruck – Website

Statische Website für https://ag-innsbruck.at, Nachfolger der WordPress-Seite.

**Stack:** [Astro](https://astro.build) (TypeScript) + reines CSS. Inhalte kommen beim Build aus Strapi; die fertige Seite braucht weder Datenbank noch PHP.
`npm run build` erzeugt fertige HTML-Dateien in `dist/`, die auf jeden Webspace passen.

## Lokal starten

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # erzeugt dist/
npm run preview  # dist/ lokal ansehen
```

Node 22 oder neuer.

## Wo ändere ich was?

**In Strapi** (`../ag-innsbruck-cms`, siehe README dort): Fotos, Partner, Team, Beiträge, Follower, Auflage, 1×1-PDF.

**Im Code:**

| Was | Datei |
|---|---|
| E-Mail, Links zu Instagram und ÖH, Wahltermin, Menü | `src/config.ts` |
| Forderungen | `src/data/forderungen.ts` |
| Kacheln und Texte der Startseite | `src/pages/index.astro` |
| Kooperationsformate | `src/pages/kooperation.astro` (Liste `formate`) |
| Farben, Schrift | `src/styles/global.css` (CI: Orange #EF7B1F, wie die AG-App) |
| Impressum / Datenschutz | `src/pages/impressum.astro`, `src/pages/datenschutzerklaerung.astro` |

Offene Aufgaben stehen in [BACKLOG.md](BACKLOG.md).

## Verbindung zu Strapi

`STRAPI_URL` in `.env` (Vorlage: `.env.example`). Die Abfragen stehen in `src/lib/cms.ts`.

- `npm run build` holt alles aus Strapi und kopiert die Bilder nach `dist/`. Läuft Strapi nicht, bricht der Build ab.
- Die ÖH-Newsletter auf „Aktuelles“ holt jeder Build automatisch von oehweb.at (`src/lib/newsletter.ts`).
- Die alten Beiträge (2021/22) sind nur noch über ihre Adresse erreichbar, nicht mehr verlinkt.
- `npm run dev` zeigt ohne Strapi die alten Inhalte aus `src/` (mit Warnung im Terminal).
- Ohne `STRAPI_URL` läuft die Website ganz ohne CMS mit `src/data/`, `src/content/` und `src/assets/`.

## Vorschau auf GitHub Pages

```bash
npm run vorschau
```

Baut die Seite mit den aktuellen Inhalten aus Strapi (muss laufen) und lädt sie in den Branch `gh-pages`.
Einmalig nötig: GitHub → Settings → Pages → „Deploy from a branch“ → `gh-pages`, `/ (root)`.
Die Vorschau ist öffentlich, wird aber per `noindex` nicht von Google aufgenommen.

## Veröffentlichen (netcup Webhosting)

1. `npm run build`
2. Den **Inhalt** von `dist/` per SFTP/FTP (oder im netcup-Dateimanager) in das Web-Verzeichnis der Domain hochladen.
   `dist/.htaccess` ist eine versteckte Datei – mit hochladen (Weiterleitungen, Caching, HTTPS).
3. Vorher die WordPress-Dateien sichern und aus dem Verzeichnis entfernen (oder die Domain auf einen neuen Ordner zeigen lassen).

Die Adressen der alten Seite bleiben gleich (`/oeh-wahl/`, `/wer-wir-sind/`, Beiträge usw.).
Alte PDF-Links unter `/wp-content/…` werden per `.htaccess` auf das neue 1×1 umgeleitet.

## Bewusste Entscheidungen

- **Kein Facebook**, Instagram-Links in Kopfzeile, „Komm dazu“-Block und Fußzeile.
- **Design „Mosaik“**: weiße Seite, gerundete Kacheln in CI-Farben. Text auf Orange ist dunkel, weil Weiß dort schlecht lesbar ist.
- **Partner-Bereich** erscheint auf Startseite und Kooperation erst, wenn es Partner gibt. Die Gutscheinheft-Seite zeigt bis dahin Platzhalter: **vor dem Onlinegehen ersetzen**, ebenso `[AUFLAGE]`.
- **Kein eingebetteter Instagram-Feed**, nur Links aufs Profil – keine Meta-Skripte, keine Cookies, kein API-Token.
- **Kein Formular**: „Mitmachen“ öffnet eine vorbereitete E-Mail bzw. Instagram. Der Newsletter-Block (WordPress-Plugin) ist entfallen.
- Schrift Montserrat (Social-/Print-CI) lokal eingebunden, keine Google-Fonts-Anfragen.
