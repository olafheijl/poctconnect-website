# POCT Connect — Astro

Eerste fase: reconstructie van de bestaande publieke homepage, met originele
teksten, CSS en lokaal opgeslagen afbeeldingen. Geen publicatie of wijzigingen
aan de bestaande website, DNS of https://www.poctconnect.nl/ui.

## Ontwikkelen

Node 22.12 of nieuwer:

```sh
npm ci
npm run dev
npm run build
npm run preview
```

In een omgeving zonder schrijfbare gebruikersconfiguratie:
`ASTRO_TELEMETRY_DISABLED=1 npm run build`.

## Structuur

- src/pages/index.astro: uitsluitend de homepage
- src/layouts/BaseLayout.astro: document en globale stijlen
- src/components: header, navigatie en footer
- src/data: publieke homepage-inhoud en navigatie in JSON
- src/styles: originele stijlen en responsive aanvullingen
- public/img en public/media/images: originele publieke afbeeldingen
- docs/inventarisatie.md: broninventarisatie, verificatie en open punten

De JSON-inhoud is voorbereid voor toekomstig beheer met Pages CMS. Er is nog
geen CMS gekoppeld. HTML per sectie bewaart voorlopig de bestaande bronopmaak.

De build is gecontroleerd. Visuele vergelijking in de browser moet nog plaatsvinden.
Het contactformulier is zichtbaar maar nog niet aangesloten en meldt dit expliciet.
Source Sans Pro wordt voorlopig via Google Fonts geladen. Geen chatbot of interne
handleidingen. Alleen de homepage is geïmplementeerd; overige pagina's volgen na beoordeling.
