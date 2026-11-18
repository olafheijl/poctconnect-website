# POCT Connect — modern Astro-voorbeeld

Branch `design/modern-homepage` bevat een nieuw ontwerp naast de oorspronkelijke
reconstructie. Geen publicatie of wijzigingen aan de live website of DNS.

```sh
npm ci
npm run dev
```

Vergelijk bij dezelfde browserzoom:

- `http://localhost:4321/` — modern ontwerp
- `http://localhost:4321/vergelijk/origineel/` — bestaande reconstructie

Login blijft naar `https://www.poctconnect.nl/ui` verwijzen. Er is geen contactformulier.
Algemene vragen en demo’s gaan naar info@nextdrive.nl / 085 065 37 42.
Bestaande klanten met vragen of ondersteuning gaan naar de servicedesk:
servicedesk@nextdrive.nl / 085 130 16 39. E-mail- en telefoonlinks werken rechtstreeks.
Het vervallen postadres is verwijderd, ook op de vergelijkingspagina.

## Controles

```sh
npm run check
npm run build
npm test
npm run format:check
```

In een sandbox zonder schrijfbare gebruikersconfiguratie: zet
`ASTRO_TELEMETRY_DISABLED=1` voor Astro-commando's.

## Structuur

- `src/pages/index.astro`: compositie van de moderne homepage
- `src/components/modern/`: afzonderlijke secties en gedeelde componenten
- `src/layouts/ModernLayout.astro`: moderne documentstructuur
- `src/styles/modern.css`: tokens, layout en responsive stijlen
- `src/data/modern-home.json`: gestructureerde inhoud voor toekomstig CMS-beheer
- `src/pages/vergelijk/origineel.astro`: originele homepage met eigen legacy-stijlen
- `public/`: lokaal opgeslagen originele afbeeldingen
- `tests/site.test.mjs`: controles op links, assets en functionele grenzen

Zie [ontwerp en beperkingen](docs/modern-ontwerp.md) en de oorspronkelijke
[inventarisatie](docs/inventarisatie.md). Browsercontrole staat nog open.
