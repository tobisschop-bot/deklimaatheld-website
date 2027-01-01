// Zonnepanelen: inhoud voor /zonnepanelen/ en /zonnepanelen/samenstellen/ (desktop).
// Regel: geen verzonnen cijfers. Alles met TODO komt nog van Tycho of uit een productblad.
// Prijzen op `null` = nog niet bekend → de bon toont "op maat" en telt niets op.

// ---------- Rekenvoorbeeld (indicatief) ----------
// TODO: Wp per paneel en m² uit het productblad van het gekozen paneel.
// TODO: opbrengstfactoren (kWh per Wp per jaar) laten bevestigen.
export const reken = {
  // Wp per paneel staat per paneeltype hieronder (panelen[].wp).
  m2PerPaneel: 2.0, // 54-cels paneel ± 1,76 × 1,13 m (productbladen full black 465–485 Wp)
  // Stroomprijs voor de indicatieve besparing (incl. energiebelasting en btw).
  // Bron: ANWB, gemiddelde actuele stroomprijs € 0,26/kWh (juli 2026). Bijwerken als de prijs flink verandert.
  stroomprijs: 0.26,
  minPanelen: 4,
  maxPanelen: 30,
  startPanelen: 12,
  kwhPerWp: {
    schuin: { zuid: 0.9, zozw: 0.85, ow: 0.75 },
    plat: { zuid: 0.85, oostwest: 0.8 },
  } as Record<string, Record<string, number>>, // VOORBEELDWAARDEN
};

export type DakId = 'schuin' | 'plat';
export const daken: { id: DakId; naam: string; montage: string; liggingKop: string; liggingen: { id: string; naam: string }[] }[] = [
  {
    id: 'schuin', naam: 'Schuin dak', montage: 'montage op pannendak', liggingKop: 'Ligging',
    liggingen: [{ id: 'zuid', naam: 'Zuid' }, { id: 'zozw', naam: 'Zuidoost/-west' }, { id: 'ow', naam: 'Oost of west' }],
  },
  {
    id: 'plat', naam: 'Plat dak', montage: 'ballastframe op plat dak', liggingKop: 'Opstelling',
    liggingen: [{ id: 'zuid', naam: 'Zuid' }, { id: 'oostwest', naam: 'Oost-west' }],
  },
];

// Panelen: drie full black-varianten. Merk hoeft (nog) niet genoemd te worden.
// Wp = gangbaar vermogen voor een 54-cels full black paneel in die klasse (productbladen 2026):
//   beste keus 465 Wp n-type TOPCon (bijv. JA Solar JAM54D41-465 FB, DMEGC 465 full black),
//   premium 475 Wp en extra premium 485 Wp back-contact zonder zichtbare lijnen (bijv. AIKO Neostar 3S 475/485).
// TODO: vervangen door de Wp van de panelen die jullie echt leggen + prijs per stuk incl. montage.
export const panelen = [
  { id: 'beste', label: 'Beste keus', naam: 'Full black', uitleg: 'N-type paneel met zwart frame. Veel vermogen voor je geld.', kleur: '#0F1424', wp: 465, prijsPerStuk: null as number | null },
  { id: 'premium', label: 'Premium', naam: 'Back-contact', uitleg: 'Contacten aan de achterkant: egaal zwart, zonder zichtbare lijnen. Sterker bij schaduw.', kleur: '#0B0F1C', wp: 475, prijsPerStuk: null as number | null },
  { id: 'extra', label: 'Extra premium', naam: 'Back-contact top', uitleg: 'Het hoogste vermogen per paneel. Ideaal als je dak klein is.', kleur: '#070A14', wp: 485, prijsPerStuk: null as number | null },
];

export const omvormers = [
  { id: 'string', naam: 'String', merk: 'Growatt', uitleg: 'Eén omvormer voor alle panelen. Eenvoudig en voordelig.', prijs: null as number | null }, // TODO
  { id: 'hybride', naam: 'Hybride', merk: 'Growatt', uitleg: 'Batterij-ready. Nu panelen, later een batterij erbij.', prijs: null as number | null }, // TODO
  { id: 'micro', naam: 'Micro', merk: 'Enphase', uitleg: 'Een omvormer per paneel. Sterk bij schaduw en meerdere dakvlakken.', prijs: null as number | null }, // TODO (per paneel?)
];

// Thuisbatterij. Bij Sigenergy hoort een eigen hybride omvormer (TODO: bevestigen).
// TODO: echte capaciteiten per merk en prijzen.
export const batterijMerken = ['Growatt', 'Sigenergy'];
export const batterijKwh = [5, 10, 16];
export const batterijPrijs: Record<string, Record<number, number | null>> = {
  Growatt: { 5: null, 10: null, 16: null },
  Sigenergy: { 5: null, 10: null, 16: null },
};

export const extraPrijs = {
  fase: null as number | null, // TODO meterkast naar 3-fase
  optimizerPerStuk: null as number | null, // TODO
};

export const merken = [
  { cat: 'Panelen', naam: 'A-merk, full black', tekst: 'Het merk kiezen we samen, passend bij je dak en budget.' },
  { cat: 'Omvormer en batterij', naam: 'Growatt', tekst: 'String- en hybride omvormers en thuisbatterijen.' },
  { cat: 'Thuisbatterij', naam: 'Sigenergy', tekst: 'Thuisbatterij met eigen hybride omvormer.' }, // TODO tekst laten checken
  { cat: 'Micro-omvormers', naam: 'Enphase', tekst: 'Een omvormer per paneel, voor daken met schaduw of meerdere vlakken.' },
];

export const faq = [
  { q: 'Hoeveel panelen heb ik nodig?', a: 'Dat hangt af van je verbruik en de ruimte op je dak. Met de configurator krijg je een eerste idee. Bij de opname rekenen we het precies na.' },
  { q: 'Wat merk ik van het einde van salderen?', a: 'Sinds 1 januari 2027 kun je teruggeleverde stroom niet meer wegstrepen tegen je verbruik. Je krijgt wel een terugleververgoeding van je energieleverancier. Hoe meer je zelf gebruikt, hoe meer je panelen opleveren.' },
  { q: 'Kan ik later nog een thuisbatterij toevoegen?', a: 'Ja, als je kiest voor een hybride omvormer. Die is klaar voor een batterij, zodat je er later een bij zet zonder nieuwe omvormer.' },
  { q: 'Is een thuisbatterij slim voor mij?', a: 'Dat hangt af van wanneer je stroom gebruikt. Lever je overdag veel terug en gebruik je ’s avonds veel, bijvoorbeeld met een warmtepomp of elektrisch koken, dan haal je met een batterij meer uit je panelen. We rekenen het samen met je door.' },
  { q: 'Kan er een batterij bij mijn bestaande zonnepanelen?', a: 'Vaak wel. Soms is een andere omvormer nodig, bijvoorbeeld een hybride omvormer. Dat bekijken we bij de opname.' },
  { q: 'Heb ik een 3-fase aansluiting nodig?', a: 'Niet altijd. Bij een grote set, een thuisbatterij of een warmtepomp vaak wel. We bekijken je meterkast bij de opname.' },
  { q: 'Is mijn dak geschikt?', a: 'We leggen panelen op schuine pannendaken en op platte daken. Twijfel je, stuur dan een foto mee met je aanvraag.' }, // TODO: wat we wel en niet doen
];
