# POCT Connect — Astro

Branch `design/modern-homepage` bevat uitsluitend de moderne publieke homepage.
De oorspronkelijke reconstructie blijft beschikbaar op de aparte branch
`develop/astro-homepage`. Geen publicatie of wijzigingen aan de live website of DNS.

```sh
npm ci
npm run dev
```

Open het Local- of Network-adres dat Astro toont. De ontwikkel- en previewserver
zijn ook bereikbaar op het lokale netwerk. Stoppen kan met Ctrl+C.

Login blijft naar `https://www.poctconnect.nl/ui` verwijzen. Er is geen contactformulier.
Algemene vragen en demo’s gaan naar info@nextdrive.nl / 085 065 37 42.
Bestaande klanten met vragen of ondersteuning gaan naar de servicedesk:
servicedesk@nextdrive.nl / 085 130 16 39. Het kantooradres blijft behouden.

## Controles

```sh
npm run check
npm run build
npm test
npm run format:check
```

In een sandbox zonder schrijfbare gebruikersconfiguratie:
`ASTRO_TELEMETRY_DISABLED=1` voor Astro-commando's.

## Structuur

- `src/pages/index.astro`: de publieke homepage
- `src/components/modern/`: secties en herbruikbare componenten
- `src/layouts/ModernLayout.astro`: documentstructuur
- `src/styles/modern.css`: tokens, layout en responsive stijlen
- `src/data/modern-home.json`: inhoud en navigatie voor toekomstig CMS-beheer
- `public/`: lokaal opgeslagen publieke afbeeldingen
- `tests/site.test.mjs`: controles op navigatie, assets en contactroutes

Zie [ontwerp en beperkingen](docs/modern-ontwerp.md).
[Inventarisatie](docs/inventarisatie.md) is een historisch brondocument.
De recente wijzigingen moeten nog met een volledige build en in de browser worden gecontroleerd.
