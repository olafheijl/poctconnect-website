# Modern ontwerp

Branch: design/modern-homepage. Gebaseerd op de goedgekeurde reconstructie op
develop/astro-homepage; die branch blijft ongewijzigd. Niet gepubliceerd.

## Bekijken

```sh
git switch design/modern-homepage
npm ci
npm run dev
```

Open het Local- of Network-adres dat Astro toont. Deze branch bevat uitsluitend
de moderne homepage. De oorspronkelijke reconstructie is alleen beschikbaar op
de aparte branch develop/astro-homepage.

## Ontwerp

Donkergroen en mint, lichte achtergrond, grotere koppen, rustigere tekstkolommen,
nieuw ontworpen SVG-iconen en dezelfde productfoto's en bestaande klantlogo's.
Een schematische verbinding vat de keten samen; het oorspronkelijke volledige
ketenschema staat permanent zichtbaar in een kader met titel en een link naar
de afbeelding op volledige grootte. De afbeelding schaalt mee met de schermbreedte.
Alle oorspronkelijke navigatieankers blijven bestaan. De FAQ gebruikt de
AnimatedDetails-component voor rustig openen en sluiten. Zonder JavaScript
blijven de FAQ-uitklappers bedienbaar; bij minder beweging vervalt de animatie.
De secundaire introductieknop ‘Ontdek poctConnect’ is omlijnd en transparant;
‘Plan een demo’ behoudt de opvallendere mintkleur.

De oorspronkelijke inhoudelijke uitleg, vragen, antwoorden en Saltro-referentie
zijn behouden. Korte nieuwe koppen en introductieteksten brengen hiërarchie aan;
er zijn geen nieuwe klanten, statistieken of productfunctionaliteiten verzonnen.
De typefout in het oorspronkelijke servicedesk-mailto is gecorrigeerd naar het
zichtbare adres servicedesk@nextdrive.nl.

## Cijfers in de introductie

De gebruiker heeft de volgende cijfers aangeleverd: meer dan 650.000 verstuurde
uitslagen, gemiddeld 10.000 uitslagen per maand, meer dan 550 aangesloten praktijken
en in totaal 3.300 gebruikersaccounts. Het accounttotaal omvat ook oude en gedeelde
accounts; het is geen telling van actieve of unieke personen. Er is geen schatting
van gebruikers gemaakt op basis van de gemiddelde bezetting van huisartsenpraktijken.
Ze staan in hero.stats in src/data/modern-home.json en worden handmatig bijgewerkt;
het zijn geen realtime metingen. Elke teller telt eenmaal op wanneer hij in beeld komt.
Zonder JavaScript, zonder IntersectionObserver of bij minder beweging blijft de eindwaarde
zichtbaar. Schermlezers krijgen direct de eindwaarde, zonder herhaalde aankondigingen.
Op desktop staan de vier cijfers in een raster van twee bij twee; op telefoon onder elkaar.

## Techniek

Statisch Astro. De pagina composeert afzonderlijke sectiecomponenten. Semantische
HTML, één h1, skiplink, zichtbare toetsenbordfocus, reduced-motion-ondersteuning,
responsive grid en een mobiel menu met aria-expanded en Escape-bediening.
CSS-tokens regelen kleuren, breedtes en tussenruimtes. Het moderne ontwerp gebruikt
geen Material Design Lite, jQuery, remote fonts of nieuwe frontend-runtimebibliotheken.
De oorspronkelijke implementatie en de Material Design Lite-dependency zijn
uit deze branch verwijderd.

src/data/modern-home.json bevat gestructureerde inhoud (paragrafen, voordelen,
FAQ en contactgegevens), zonder rauwe HTML. Geschikt als uitgangspunt voor Pages CMS;
het CMS is nog niet gekoppeld. Iconen zijn lokale SVG-paden met buildvalidatie op naam.
Typecontrole, formatterconfiguratie en tests staan in de repository.

## Functionele grenzen

- Alle Login-links blijven absoluut naar https://www.poctconnect.nl/ui verwijzen.
- Geen /ui-implementatie of wijzigingen aan login, live website, DNS of hosting.
- Geen chatbot, interne handleidingen of losse pagina's zoals /bridge.
- Het volledige contactformulier is verwijderd. Twee afzonderlijke contactblokken
  onderscheiden algemene vragen en demo’s van ondersteuning voor bestaande klanten.
- Het vervallen postadres (Postbus 9) is verwijderd. Het kantooradres is behouden.
- Bellen en mailen blijven mogelijk via tel:- en mailto:-links.
- Noindex op het moderne prototype; verwijderen bij een latere bewuste lancering.

## Verificatie

`npm run check`, `npm run build` en `npm test`. De tests controleren originele
ankerbestemmingen, vaste login-URL, bestaande assets en afwezigheid van oude routes,
beeldbeschrijvingen, de aparte contactkanalen en afwezigheid van het formulier
of vervallen postadres.
Browser-QA is hier niet beschikbaar. Visuele controle op desktop en mobiel,
menu-interacties en schermlezercontrole moeten nog worden uitgevoerd voordat
dit ontwerp als productierijp kan worden beschouwd.

## Bestanden nodig?

Voor het huidige ontwerp hoeft niets te worden aangeleverd. De bestaande beelden
zijn hergebruikt. Voor een definitieve versie zijn eventueel een vectorlogo en
nieuwe product-/praktijkfoto's in hogere kwaliteit bruikbaar, maar niet vereist
om het prototype te beoordelen.

## Indeling voor nieuwe en bestaande klanten

De moderne homepage biedt twee expliciete ingangen. Nieuwe laboratoria lezen
voor wie poctConnect bedoeld is, welke situaties herkenbaar zijn en wat er in een
kennismaking of demo besproken kan worden. Dit is een gespreksagenda, zonder
toezegging over geschiktheid, doorlooptijd, tarieven of specifieke koppelingen.
Configuraties, interne procedures en niet-openbare handleidingen zijn niet toegevoegd.

Bestaande klanten vinden een supportlink bovenaan de pagina en een eigen sectie
met de vaste login-URL en het telefoonnummer en e-mailadres van de servicedesk.
Algemene vragen en demo’s blijven naar het algemene contactkanaal verwijzen.

De volgorde is: introductie met cijfers, doelgroepkeuze, platform, laboratoria,
kennismaking, verbinding met volledig ketenschema, voordelen, praktijkreferentie,
klantondersteuning, FAQ en contact. Nieuwe inhoud staat in modern-home.json;
AudienceRoutes, Onboarding en CustomerSupport zijn afzonderlijke componenten.
De moderne navigatie staat in dezelfde inhoudsbron en wordt door header en footer
gedeeld.

De cijferwaarden en peildatum zijn bij deze herindeling ongewijzigd gebleven.
Responsive regels stapelen de nieuwe secties op telefoon. De inhoudelijke en
statische codecontroles zijn uitgevoerd; een volledige build en browsercontrole
van deze herindeling konden door de onbeschikbare werkomgeving niet worden uitgevoerd.

## Header en lablogo’s

De extra klantbalk boven de hoofdnavigatie is verwijderd. Ondersteuning blijft
bereikbaar via de hoofdnavigatie en de klantondersteuningssectie. Login blijft
naar de bestaande /ui-omgeving verwijzen.

De vijf lablogo’s worden op één vaste plek getoond in de volgorde Unilabs,
Meander, Maasziekenhuis, Saltro, Atalmedial, waarna de reeks opnieuw begint.
De wisseling gebeurt om de vier seconden en kan worden gepauzeerd. Er zijn
vorige- en volgende-knoppen. Automatisch wisselen pauzeert buiten beeld, in
een verborgen tabblad, bij muis-hover en bij toetsenbordfocus in de carrousel.
Bij minder beweging begint de carrousel gepauzeerd en vervalt de fade.
Zonder JavaScript blijft het eerste logo zichtbaar. Alle organisatienamen
zijn ook als tekst beschikbaar voor schermlezers.

De actuele websitebronnen zijn gecontroleerd op PoctConnect met hoofdletter P;
die variant is niet aangetroffen. De merktekst gebruikt poctConnect. URL’s en
bestandsnamen zijn niet aangepast. De animatielogica is met een gesimuleerde
browseromgeving gecontroleerd; een echte build en browsercontrole blijven nodig.
