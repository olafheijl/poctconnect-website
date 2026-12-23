# poctConnect

Astro bouwt de publieke homepage, het bridgeoverzicht en drie handleidingen als statische HTML. De login verwijst naar de bestaande applicatie op https://www.poctconnect.nl/ui.

## Publiceren via GitHub Pages

1. Kies in de repository **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Open **Actions → GitHub Pages → Run workflow** en kies **main**.
3. Na een geslaagde build en controle toont de stap **deploy** het webadres.

De workflow publiceert alleen `dist/`. Start hem opnieuw voor elke release. Een push naar main zet de site dus niet automatisch online. GitHub levert het basispad voor de projectsite of een ingesteld eigen domein. De workflow wijzigt geen DNS-instellingen.

## Lokaal werken

Gebruik Node.js 24 en npm. Start met `npm ci` en `npm run dev`. Astro toont het lokale adres.

```sh
npm run format:check
npm run check
npm run build
npm test
npm run preview
```

De tests lezen de laatste build uit `dist/`. Test het GitHub-projectpad lokaal met de volgende commando’s in een POSIX-shell.

```sh
export PAGES_BASE=/poctconnect-website
npm run build && npm test
npm run preview
```

## Beheer

- Bewerk de homepage, navigatie, klantlogo’s en contactgegevens in `src/data/modern-home.json`.
- Beheer de modellen in `src/data/bridges.ts` en de instructies in `src/data/bridge-guides/`.
- Plaats publieke media in `public/`. Gebruik `sitePath()` voor lokale absolute paden in Astro. CSS-paden verwerkt Vite. De handleidingen gebruiken relatieve paden vanaf de modelmap.
- De pagina’s staan in `src/pages/`, de onderdelen in `src/components/modern/` en de gedeelde stijlen in `src/styles/`.
- [Historische inventarisatie](docs/inventarisatie.md) beschrijft de oorspronkelijke website.
