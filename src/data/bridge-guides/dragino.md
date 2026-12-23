<h2 id="Bridge">Aansluiting</h2>

De poctConnect-bridge stuurt testresultaten veilig door naar het laboratorium. De Dragino is een wit kastje van ongeveer 10 × 5 × 2 cm met zes statuslampjes. Volg de netwerkkabel vanaf de POC-analyzer om de bridge te vinden. Komt de kabel uit bij een aansluiting in de muur, kijk dan in de patchkast.

Sluit de kabels van links naar rechts aan:

1. **Voeding (9–15 V).** De zwarte stroomkabel moet altijd aangesloten zijn.
2. **WAN-poort.** Sluit de netwerkkabel van de praktijk aan. Bij gebruik van wifi blijft deze poort leeg.
3. **LAN-poort.** De netwerkkabel naar de POC-analyzer moet altijd aangesloten zijn.

<img src="../media/bridges/dragino-aansluiting.webp" alt="Dragino met van links naar rechts de aansluiting voor voeding, WAN en LAN" width="1200" height="789" loading="lazy">

De USB-poort aan de zijkant wordt niet gebruikt.

<h2 id="lampjes">Statuslampjes</h2>

De Dragino is er met groene en met rode lampjes. Kijk naar de iconen om te zien wat elk lampje aangeeft.

<img src="../media/bridges/dragino-lampjes.webp" alt="De zes statuslampjes en hun iconen op de bovenkant van de Dragino" width="1200" height="857" loading="lazy">

- **Aan-uitknop.** Brandt continu als de bridge stroom heeft.
- **Hartje.** Dit lampje speelt geen rol bij het controleren van de verbinding.
- **Wereldbol.** Brandt continu bij een internetverbinding. Bij actuele software betekent knipperen dat de verbinding niet tot stand komt.
- **Netwerk (twee naast elkaar).** De WAN- en LAN-lampjes knipperen bij een bekabelde internetverbinding als de POC-analyzer aanstaat. Een lampje kan uit zijn als er geen netwerkverbinding is, de analyzer uitstaat of de bridge wifi gebruikt. Bij wifi is het netwerklampje naast het wifi-icoon uit.
- **Wifi.** Knippert als de bridge via wifi verbonden is. Bij een bekabelde WAN-verbinding kun je dit lampje buiten beschouwing laten.

Bij sommige bridges met rode lampjes draait nog oudere software. Dan kan het wereldbollampje bij een werkende verbinding langzaam knipperen (lang aan, kort uit). Bridges met groene lampjes gebruiken de actuele software. Neem bij twijfel contact op met het aangesloten laboratorium.

<h2 id="Storingen">Storingen oplossen</h2>

Start eerst de bridge opnieuw op en daarna de POC-analyzer.

1. **Vind de bridge.** Volg zo nodig de netwerkkabel vanaf de POC-analyzer.
2. **Start de bridge opnieuw op.** Haal de zwarte stroomkabel los, wacht 10 seconden en sluit de kabel weer aan. Het opstarten duurt ongeveer één tot twee minuten. Tijdens het opstarten knipperen de lampjes.
3. **Start de POC-analyzer opnieuw op.** Wacht tot de bridge is opgestart. Zet de analyzer helemaal uit en daarna weer aan.
4. **Controleer de verbinding.** Is de storing er nog? Neem dan contact op met het aangesloten laboratorium.
