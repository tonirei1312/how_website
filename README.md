# House of Worship – Website

Neue Grundlage für house-of-worship.com. Gebaut mit [Astro](https://astro.build), statische Seite.

## Lokal starten

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # fertige Seite in dist/
```

## Aufbau

Der Look entspricht der bisherigen Framer-Seite (house-of-worship.com): Schrift Aether Mono A, Hintergrund #fdfaf9, Punktraster, Körnung, Linien und Kreise im About-Bild.

- `src/data/site.ts` – Texte (Roomie, About), Kontaktadresse und die Adresse der 3D-Demo.
- `src/pages/index.astro` – Startseite: Titel, PRODUCT, EXPLORE (3D-Modell und interaktive Zeichnungen als iframe), ABOUT US, CONTACT.
- `src/pages/imprint.astro`, `privacy.astro` – Rechtstexte von der bisherigen Seite.
- `src/components/Dots.astro` – Punktraster.
- `src/styles/global.css` – Schrift, Farben, Titelbänder, Körnung.
- `public/images/`, `public/fonts/` – Bilder und Schrift der bisherigen Seite.

## Offen

- Howie (Maskottchen mit Sprechblasen) ist nicht übernommen.
- Kontaktformular schickt vorerst per `mailto:`; Formular-Dienst anbinden.
- Datenschutztext nennt noch Framer als Hoster und Google Analytics; an Cloudflare anpassen.
- Hosting: Cloudflare Workers (Static Assets), Konfiguration in `wrangler.jsonc`. Build `npm run build`, Ausgabe `dist`.
