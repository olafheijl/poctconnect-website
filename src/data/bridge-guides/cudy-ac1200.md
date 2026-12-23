<h2 id="Bridge">Aansluiting</h2>

De poctConnect-bridge stuurt testresultaten veilig door naar het laboratorium. De Cudy AC1200 is een oranje kastje van ongeveer 10 × 5 × 2 cm. Volg de netwerkkabel vanaf de POC-analyzer om de bridge te vinden. Komt de kabel uit bij een aansluiting in de muur, kijk dan in de patchkast.

Sluit de kabels van links naar rechts aan:

1. **Power.** De witte stroomkabel moet altijd aangesloten zijn.
2. **LAN-poort.** De netwerkkabel naar de POC-analyzer moet altijd aangesloten zijn.
3. **WAN-poort.** Sluit de netwerkkabel van de praktijk aan. Bij gebruik van wifi blijft deze poort leeg.
4. **USB-poort.** Deze poort blijft leeg.

<img src="../media/bridges/cudy-ac1200-aansluiting.webp" alt="Cudy AC1200 met de aansluitingen voor voeding, LAN, WAN en USB" width="1200" height="1200" loading="lazy">

<h2 id="Storingen">Storingen oplossen</h2>

Start eerst de bridge opnieuw op en daarna de POC-analyzer.

1. **Vind de bridge.** Volg zo nodig de netwerkkabel vanaf de POC-analyzer.
2. **Start de bridge opnieuw op.** Haal de witte stroomkabel los, wacht 10 seconden en sluit de kabel weer aan. Het opstarten duurt ongeveer één tot twee minuten. Tijdens het opstarten knipperen de lampjes.
3. **Start de POC-analyzer opnieuw op.** Wacht tot de bridge is opgestart. Zet de analyzer helemaal uit en daarna weer aan.
4. **Controleer de verbinding.** Is de storing er nog? Neem dan contact op met het aangesloten laboratorium.

<h2 id="Wifi">Verbinden met het wifi-netwerk van de praktijk</h2>

### Wat heb je nodig?

- Een computer of laptop
- De wifi-naam en het wifi-wachtwoord van de praktijk
- Een bridge die aanstaat en stroom krijgt van de CRP-meter
- De wifi- en inloggegevens van de bridge. Vraag die aan bij de helpdesk via [085 130 16 39](tel:+31851301639) of [servicedesk@nextdrive.nl](mailto:servicedesk@nextdrive.nl).

### 1. Maak verbinding met de bridge

Open de wifi-instellingen van je computer en verbind met **SmartConnect-5G**. Gebruik het wifi-wachtwoord dat je bij de helpdesk hebt aangevraagd. Schakelt je computer steeds terug naar het netwerk van de praktijk? Kies dan bij dat netwerk tijdelijk **Verbinding vergeten**.

### 2. Log in op de bridge

1. Open je browser en typ `https://10.130.1.1` in de adresbalk.
2. Druk op **Enter**. Geeft de browser bij dit lokale adres een beveiligingsmelding? Kies **Doorgaan** of **Geavanceerd** → **Toch doorgaan**.
3. Log in met de gebruikersnaam en het wachtwoord die je bij de helpdesk hebt aangevraagd.

### 3. Verbind de bridge met het wifi-netwerk

1. Ga in het menu naar **Poctconnect** → **Wireless WAN**.
2. Klik op de bovenste knop **Scan**.
3. Zoek het wifi-netwerk van de praktijk in de lijst en klik bij dat netwerk op **Join Network**.
4. Vul het wifi-wachtwoord van de praktijk in en klik op **Submit**.
5. Laat de instellingen op het volgende scherm staan en klik op **Save**.
6. Klik op **Save & Apply**. De bridge maakt nu verbinding.

### 4. Controleer de verbinding

Wacht tot de statusregel aangeeft dat de bridge verbonden is en het lampje continu wit brandt. Dit kan enkele seconden duren.

Lukt het verbinden niet? Controleer het wifi-wachtwoord van de praktijk en doorloop de stappen opnieuw. Neem zo nodig contact op met de helpdesk via [085 130 16 39](tel:+31851301639) of [servicedesk@nextdrive.nl](mailto:servicedesk@nextdrive.nl).
