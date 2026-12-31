# De Klimaatheld: mobiele site updaten naar het niveau van desktop

**Startdocument voor een nieuwe chat.** Lees dit helemaal door voordat je iets bouwt.
Opgesteld op 31 december 2026, na de livegang van de desktopversie (19 december 2026).

---

## 1. Waar we staan

- De site is eerst **mobile-first** gebouwd. Daarna is de **desktopversie** gemaakt, vanuit dezelfde lijnen, en die is verder doorontwikkeld.
- Desktop staat sinds 19 december 2026 live op `main` (commit `c0274f7`, plus `10f1006` voor smalle desktopvensters).
- **Het probleem:** desktop is nu verder dan mobiel. Desktop heeft per pagina een eigen, uitgewerkt ontwerp (configurators, stappenplannen, interactieve blokken). Mobiel draait vaak nog op de eerste versie of een sobere invulling. Zonnepanelen heeft op mobiel zelfs geen configurator.
- **Het doel:** de mobiele site wordt de **belangrijkste plek waar klanten binnenkomen**. Mobiel krijgt de meeste aandacht. We trekken mobiel op naar (minstens) het niveau van desktop, met dezelfde inhoud, functies en huisstijl, maar ontworpen voor de duim en niet als verkleinde desktop.

## 2. Werkwijze met Tycho (vaste afspraken)

- Communicatie in **informeel, kort Nederlands**. Resultaat eerst, geen lange uitleg.
- **Eerst laten zien, dan live.** Toon een preview met een screenshot (mobiel, 390 px breed). Pas live na Tycho's "ja".
- Zegt Tycho "zet op de site / zet erin / voeg toe / ga live", dan push je **direct naar productie** (`main`).
- **Ontwerpkeuzes:** laat per pagina 2–3 richtingen zien (schets of screenshot). Tycho kiest, daarna bouw je uit. Zo is desktop ook gegaan.
- **Niet verder gaan dan gevraagd.** Pas geen andere pagina's of de desktopversie aan zonder dat het gevraagd is.
- **Netlify-credits:** elke push naar een branch met deploy kost credits. Bundel wijzigingen. Tussentijdse commits die geen deploy nodig hebben krijgen `[skip ci]`. **Een live merge mag nooit `[skip ci]` bevatten**, anders slaat Netlify de deploy over. Gebruik `git merge --no-ff` met een schone commitboodschap.

## 3. Inhoudsregels (niet onderhandelbaar)

- **Geen verzonnen reviews, citaten, klantnamen of cijfers.** Een citaat mag alleen als Tycho de inhoud levert. Zonder naam schrijf je "Klant uit [plaats]".
- **Geen nepfoto's als eigen werk.** Gegenereerde beelden of stockbeelden alleen als sfeerbeeld of uitleg, nooit als "ons project". Geen foto's van andermans Google-profiel gebruiken.
- **Prijzen zijn indicatief.** Gebruik "v.a." of "indicatief" en zet ISDE als "tot € …" met een verwijzing naar de RVO-meldcodelijst.
- Toon: technisch maar simpel, strak en zakelijk. De mascotte (Klimaatheld-poppetje) mag terugkomen, maar speels met mate.

## 4. Techniek

| Onderdeel | Waarde |
|---|---|
| Framework | Astro (statisch) |
| Repo | `tobisschop-bot/deklimaatheld-website`, branch `main` = live (mobiel + desktop) |
| Hosting | Netlify, site `keen-crostata-8903d3`, account t.o.bisschop@gmail.com. Domein deklimaatheld.nl |
| Build lokaal | `npx astro build --outDir /tmp/dk`, serveren met `python3 -m http.server 8790` vanuit `/tmp/dk` |
| Testen | Playwright Chromium op 390, 375 en 360 px (WebKit is niet te installeren via de proxy). Check altijd `document.documentElement.scrollWidth` == viewportbreedte (geen horizontale scroll) |
| Commits | `git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit …` met de gebruikelijke Co-Authored-By-regel |
| Netwerk | De proxy blokkeert `cdn.prod.website-files.com` (Weheat/Quatt-afbeeldingen). Die tonen lokaal niet, live wel |

### Zo werkt de splitsing mobiel ↔ desktop (belangrijk!)

- `src/layouts/Base.astro` toont de **mobiele inhoud** in de standaard-slot en de **desktopinhoud** in `slot="desktop"`.
- Desktop geldt vanaf **1024 px**, en ook op een **desktopvenster vanaf 700 px met muis** (`(hover: hover) and (pointer: fine)`). Dat venster wordt dan op 1024 px getoond en meegeschaald.
- Alle desktopstijlen staan in `src/styles/desktop.css` en `desktop-home.css`, binnen die media queries. Desktopcomponenten staan in `src/components/desktop/Dk*.astro`.
- **Mobiel bewerken = de standaard-slot en de mobiele componenten.** Raak `Dk*`-bestanden en desktop-CSS niet aan. Mobiele stijlen staan in `src/styles/global.css` en in de `<style>`-blokken van de mobiele componenten.
- **Data wordt gedeeld** (`src/data/*.ts`: warmtepompen, configurator, aircos, zonnepanelen, service, diensten, projecten, site). Prijzen en specs pas je één keer aan en dan gelden ze voor beide versies. Hergebruik deze data altijd, dupliceer niets.
- Je mag **logica uit Dk-componenten overnemen** (rekensommen, configuratorstappen, URL-opbouw naar `/offerte/`), maar maak liefst gedeelde helpers in `src/data/` of `src/lib/` in plaats van te kopiëren.

### Huisstijl (tokens, al in gebruik)

- Rood `#D6283A` (donker `#B01F2F`, zacht `#FBE3E5`), navy `#141A2E`, diep `#0B132B`
- Groen (ISDE/besparing) `#1E9E6A` / `#2E8B57`, licht `#4CC38A`, zacht `#D9F0E2`
- Achtergrond `#F4F6F9`, lijnen `#E3E7ED`, muted tekst `#5A6475`, grijs `#9AA3B2`
- Font: **Archivo** (display met `font-stretch` condensed voor koppen, body normaal)
- Beeldtaal: rode diagonaal, donkere "showroom" voor productbeelden, Heat Geek-stempel en KH-held in de COP-grafiek

## 5. Inventaris: wat heeft desktop dat mobiel mist?

| Pagina | Desktop (live) | Mobiel nu | Gat / opdracht |
|---|---|---|---|
| **Home** `/` | DkHero, DkSpotlight (warmtepomp met kleurwissel), DkIntro, DkHeatGeek, DkInstallatie ("Kies jouw installatie"), DkAssortiment, DkOverOns, DkContact | Eerste versie: hero + besparingscheck, COP, zorgeloos, stappen, warmtepompen, gasvrij/hybride, service, ISDE+lening, CTA | Opnieuw opbouwen in de nieuwe lijn: spotlight met kleuren, installatiekeuze, assortiment, over ons, contact. **Hoogste prioriteit** |
| **Warmtepomp-configurator** `/warmtepompen/<model>/` (12 modellen) | DkConfigurator: split screen, uitvoering → vermogen → kleur → bediening → boiler, besparing over 1/3/7/10 jaar, ISDE eraf, terugverdientijd | `Configurator.astro` + ConfigBar: werkt, maar oudere vorm | Zelfde stappen en rekensom, met mobiele flow (stap voor stap, vaste prijsbalk onderin), besparing rustig getoond |
| **Offerte** `/offerte/` | DkOfferte: winkelmand/checkout, stappen links, sticky bestelbon rechts, leest configuratorkeuze uit de URL | Lang formulier (PageHero + velden) | Checkout-gevoel op mobiel: bestelbon als inklapbare samenvatting bovenaan, stappen eronder. Moet alle URL-parameters van alle configurators goed overnemen |
| **Warmtepompen-overzicht** `/warmtepompen/` | DesktopWarmtepompen (catalogus, showroom) | PageHero, kaarten, postcodeform, FAQ | Showroom-/catalogusgevoel, filter hybride/all-electric, prijs v.a. + ISDE per kaart |
| **Subsidie** `/subsidie/` | DkSubsidie: stappenplan (richting C), modeltegels met ISDE-balk, voorwaardencheck (installateur/RVO/aanvraag al aangevinkt) | PageHero, tekst, FAQ, CTA | Stappenplan + interactieve ISDE-check per model overnemen (balk helemaal groen en € 0 als de ISDE de prijs dekt) |
| **Airco-overzicht** `/airco/` | DkAircoOverzicht (licht & strak) | DienstPagina + AircoAssortiment | Licht & strak overnemen |
| **Airco-configurator** `/airco/<serie>/` (8 series) | DkAirco: "live offertebon", multi-split met kamers langs een leiding, waarschuwing bij >5–10% overcapaciteit | AircoConfigurator (mobiel deel) | Multi-split en offertebon op mobiel, prijs op een vaste plek |
| **Zonnepanelen** `/zonnepanelen/` | DkZonnepanelen (richting C: donker podium, panelenslider) | **Placeholder** (PageHero + FAQ) | Volledig mobiel ontwerp maken |
| **Zonnepanelen samenstellen** `/zonnepanelen/samenstellen/` | DkZpSamenstellen: daktype/ligging, panelen (465/475/485 Wp full black), omvormer (Growatt/Enphase), batterij (Growatt/Sigenergy), 3-fase/optimizers, opbrengst + besparing | **Geen configurator**, alleen een verwijzing naar de offerte | Mobiele configurator bouwen |
| **Service & onderhoud** `/service/` | DkService: pakketten Basis/Zorgeloos/Compleet met subtiel neon rond de gekozen kaart, "Wij zien het eerder dan jij" | PageHero, tekst, FAQ | Pakketkeuze + monitoringblok. Let op: €189 eenmalige opname voor installaties van buiten het eigen assortiment |
| **Vloerverwarming** `/vloerverwarming/` | DkVloerverwarming: interactieve vloerdoorsnede (richting A), kaarten "Lauw water, hoge COP" + "Wat zit er in de prijs" | DienstPagina (generiek) | Doorsnede in mobiele vorm (tikken i.p.v. hover), beide kaarten |
| **LT-verwarming** `/lt-verwarming/` | DkLtVerwarming (Jaga Strada / Strada Ventilo, COP-grafiek met stempel) | DienstPagina (generiek) | Eigen mobiel ontwerp |
| **Over ons** `/over-ons/` | DkOverOns-blok op home (desktop gebruikt verder de standaardpagina) | PageHero + tekst + CtaCard | Opfrissen in de nieuwe stijl |
| **Verduurzamen** `/verduurzamen/` | Geen eigen desktopontwerp | CasesCarrousel e.d. | Lage prioriteit. Check of de cases geen verzonnen content tonen |
| Service afsluiten, bedankt, 404, privacy, voorwaarden | Standaard | Standaard | Alleen stijl gelijktrekken |

## 6. Voorstel volgorde

1. **Fundament:** mobiele header/menu, footer, knoppen, kaarten, typografie en een sticky CTA-balk gelijktrekken met de desktopstijl. Maak een kleine set gedeelde mobiele componenten.
2. **Home** (eerste indruk, grootste instroom).
3. **Warmtepomp-configurator → Offerte** (de verkoopflow, end-to-end testen met alle 12 modellen).
4. Warmtepompen-overzicht.
5. Subsidie.
6. Airco-overzicht + airco-configurator (incl. multi-split).
7. Zonnepanelen + samenstellen (nu het grootste gat).
8. Service, vloerverwarming, LT-verwarming.
9. Over ons, verduurzamen, overige pagina's.

Per stap: 2–3 richtingen laten zien → Tycho kiest → bouwen → screenshots op 390 px → "ja" → live.

## 7. Mobiele kwaliteitseisen

- Duimbereik: belangrijkste knop onderin. Tikdoelen minimaal 44×44 px.
- Geen horizontale scroll op 360–430 px. Lange namen (bijv. "HeatBattery XL") moeten in hun kaart passen.
- Prijs en totaal altijd zichtbaar in configurators (vaste balk onderin), zonder dat de balk inhoud afdekt (rekening houden met `env(safe-area-inset-bottom)` op iPhone).
- Snel: afbeeldingen in WebP, lazy loading onder de vouw, geen zware scripts. Kleurwissels met preload (zoals in DkSpotlight, i.v.m. Safari).
- Hover-interacties van desktop worden tikken of uitklappen op mobiel.
- Toegankelijk: echte `<button>`/`<label>`, `aria-pressed`, voldoende contrast, `prefers-reduced-motion` respecteren.
- Na elke wijziging die de flow raakt: configurator → `/offerte/` doorklikken en controleren dat alle keuzes en de prijs aankomen.

## 8. Openstaande punten om mee te nemen

- **Reviewcijfers** op desktop-intro ("9,4 uit 68 reviews, 97% raadt aan") moet Tycho verifiëren voordat ze ook op mobiel komen.
- **Weheat Swift:** prijs en ISDE nog niet ingevuld ("Op aanvraag").
- **Haier Super Aqua:** de ISDE (€ 4.175) is hoger dan de v.a.-prijs (€ 3.668). Waarschijnlijk klopt een van de twee niet; laat Tycho dit checken.
- **Quatt:** all-electric (€ 8.950) en HeatBattery M/L/XL (€ 1.950 / € 2.450 / € 2.950) zijn ingeschat; alleen de Hybrid-prijs (€ 5.230) komt van Tycho. ISDE € 2.350 is ook ingeschat.
- **Privacyverklaring en voorwaarden** staan live als concept.
- WhatsApp-knop is verborgen tot er een nummer is.

## 9. Eerste opdracht in de nieuwe chat

> "Lees `MOBIEL-UPDATE-START.md`. Bekijk de huidige mobiele site op 390 px en zet per pagina naast elkaar wat mobiel nu toont en wat desktop toont (screenshots). Begin daarna met stap 1 (fundament) en laat me 2–3 richtingen zien voor de mobiele header, het menu en de sticky CTA."
