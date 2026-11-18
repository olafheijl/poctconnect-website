# Publieke inventarisatie — 5 november 2026

## Bron en scope

Bron: https://www.poctconnect.nl/. Publieke HTML, /css/m8tini.css en
/js/m4tini.js zijn gelezen. Geen afgeschermde pagina's of /ui bezocht.
De bestaande repository olafheijl/poctconnect-website bevatte op main alleen
README.md (399d9f1). Ontwikkelbranch: develop/astro-homepage.

## Pagina's en navigatie

De homepage is één lange pagina. De navigatie verwijst naar Login (absolute
https://www.poctconnect.nl/ui) en de ankers poctconnect, poctconnect-keten,
laboratoria, waarom, wat-anderen-zeggen, veelgestelde-vragen en contact.
Tussenliggende secties zijn banner, gebruikers en faq. Er zijn vanuit de
homepage geen andere publieke HTML-pagina's gelinkt. /sitemap.xml geeft 404;
de inventarisatie is daarom geen bewijs dat er nergens meer publieke pagina's bestaan.
robots.txt sluit /admin en /beheer uit; die zijn niet bezocht of overgenomen.

## Vormgeving

Source Sans Pro 300/400/700; lopende tekst 20px/31px, h1 44px/53px.
Turquoise #4DB2AC, donkergroen #2F6763, zwart en wit; contactvlak #F7F7F7.
Material Design Lite grid met maxbreedte 1140px, doorgaans 8/4 kolommen.
Header met beeldlogo, Login en schermvullend navigatiemenu. Fotobanner met
transparant turquoise actualiteitenkolom. Daarna introductie, ketendiagram,
brede gebruikersfoto, laboratoriumtekst, zes voordelen, referenties, FAQ en contact.
Zwarte footer. Originele CSS is lokaal behouden, exclusief handleidingselectors;
kleine responsive aanvullingen staan afzonderlijk in responsive.css.
Legacy jQuery is vervangen door beperkte native JavaScript voor het menu en ankers.
Contactlabels Name/Message/Submit volgen de omzetting in het oorspronkelijke script.

## Afbeeldingen

Alle 21 benodigde beeldbestanden zijn succesvol lokaal gedownload:

- img/banner.jpg, img/poctconnect-logo-final.png, img/favicon.png
- media/images/icon-connect.png, icon-lock.png
- media/images/poct1.jpg, poct2.png, poct3.png
- media/images/poct-keten.png, poct-gebruikers.jpg
- media/images/usp1.png t/m usp6.png
- media/images/logo-saltro.png, logo-meander.jpg, logo-maasziekenhuis.png,
  atal_medial_Logo.webp, logo-unilabs.svg

Er ontbreken voor de homepage geen bekende afbeeldingen. Source Sans Pro wordt,
zoals bij het origineel, nog van Google Fonts geladen; lokale fontbestanden ontbreken.
De oorspronkelijke Material Icons zijn vervangen door tekstsymbolen voor de twee
bedieningselementen; hun vorm kan licht afwijken. Het oude IE-shiv is niet overgenomen.
Voor verdere publieke pagina's is nog geen volledige assetlijst vast te stellen.

## Structuur en CMS

src/pages/index.astro is de enige route. Herbruikbare BaseLayout, Header,
Navigation en Footer. Publieke sectie-inhoud staat in src/data/home.json;
navigatie staat in src/data/navigation.json. Dit scheidt inhoud van componenten.
Pages CMS kan deze JSON-bestanden later bewerken. Het HTML per sectie behoudt
nu de bronopmaak; verdere omzetting naar gestructureerde CMS-velden volgt na
visuele goedkeuring. Er is nog geen CMS gekoppeld of authenticatie ingesteld.

## Verificatie en open punten

ASTRO_TELEMETRY_DISABLED=1 npm run build slaagt: één statische pagina.
package-lock.json is aanwezig; git diff --check slaagt. Alle lokale afbeeldings-
verwijzingen worden op bestaan gecontroleerd. Geen browser-/screenshotvergelijking
uitgevoerd: visuele gelijkheid en mobiel gedrag moeten nog worden beoordeeld.
Het contactformulier behoudt het uiterlijk maar verstuurt niet; de melding noemt
info@nextdrive.nl als alternatief. Een nieuwe backend valt buiten deze stap.
Het oorspronkelijke servicedesk-mailto bevatte een typefout; deze is in deze
getrouwe kopie nog behouden en vereist inhoudelijke beoordeling.
Geen chatbot, interne handleidingen, deploymentworkflow, DNS-wijziging of /ui-route.
De overige pagina's blijven buiten de implementatie tot de homepage is beoordeeld.
