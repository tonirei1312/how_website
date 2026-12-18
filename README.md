# House of Worship – Website

Neue Grundlage für house-of-worship.com. Gebaut mit [Astro](https://astro.build), statische Seite.

## Lokal starten

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # fertige Seite in dist/
```

## Aufbau

- `src/data/site.ts` – Inhalte an einer Stelle (Kontakt, Roomie-Texte, Datenblatt, Farben). Unbestätigte Werte sind mit `TODO` markiert.
- `src/pages/index.astro` – Startseite: Hero, 01 Roomie (mit 3D-Demo, Farben, Datenblatt), 02 The art of taking time, 03 In the studio, 04 Listening sessions, 05 Contact.
- `src/layouts/Base.astro` – Kopf- und Fußzeile.
- `src/styles/global.css` – Gestaltung nach dem Booklet: Off-White, Inter Tight (Ersatz für Neue Haas Grotesk), Cutive Mono (Schreibmaschine), punktierte Linien, Nummern rechts.
- `public/images/` – Fotos aus dem Booklet (WebP, 1800 px und 900 px).

## Offen

- Datenblatt: Werte zwischen alter Seite/Booklet und Roomie-Demo abgleichen.
- Preis: Booklet 8.799 € / Paar, alte Seite „upon request“.
- Formulare schicken vorerst per `mailto:`. Für Newsletter und Kontakt einen Dienst anbinden.
- Impressum und Datenschutz von der alten Seite übernehmen.
- Hosting: Cloudflare Workers (Static Assets), Konfiguration in `wrangler.jsonc`. Build `npm run build`, Ausgabe `dist`.
