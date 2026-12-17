// Doorsnede-tekening (variant B) voor "Kies jouw installatie".
// Pure string-bouwer: wordt server-side gebruikt voor de eerste tekening en client-side bij elke wissel.
// Coördinaten komen uit de oude DkSchemas (viewBox 640×420), hotspots blijven dus op dezelfde plek.

type Pipe = [string, string];
type Part = string | [string, ...number[]];
type Label = [number, number, string, string?];
interface Scene { under?: string[]; parts: Part[]; pipes: Pipe[]; labels: Label[] }

const AIR: Pipe[] = [['air', 'M4 316H32'], ['air', 'M4 338H32'], ['air', 'M4 360H32']];
const LOOP: Pipe[] = [['hot', 'M156 322H250'], ['cold', 'M250 352H156']];
const VLOER = 'M460 322V372h16v-10h16v10h16v-10h16v10h16v-10h16v10h16v-10h16v10h16';
const AEP: Pipe[] = [...AIR, ...LOOP, ['hot', 'M314 306H357V280'], ['tap', 'M357 168V160H430V176'], ['hot', 'M314 322H460V216H484'], ['cold', 'M484 228H470V346H314'], ['hot', VLOER]];

const SC: Record<string, Scene> = {
  hybride: {
    parts: ['unit', 'binnen', 'ketel', ['tap', 372, 168], ['rad', 470, 198, 96, 40], ['rad', 470, 320, 96, 40]],
    pipes: [...AIR, ...LOOP, ['hot', 'M314 312H420V216H470'], ['hot', 'M420 312V338H470'], ['cold', 'M470 228H444V350H314'], ['kp', 'M282 252V296'], ['tap', 'M314 186H372V176']],
    labels: [[8, 292, 'buitenlucht']],
  },
  ae: {
    parts: ['unit', 'binnen', 'boiler', ['tap', 430, 168], ['rad', 484, 198, 90, 40]],
    pipes: AEP,
    labels: [[8, 292, 'buitenlucht'], [560, 100, 'geen gas', 'g']],
  },
  zon: {
    parts: ['sun', 'panelen', 'omvormer', 'unit', 'binnen', 'boiler', ['tap', 430, 168], ['rad', 484, 198, 90, 40]],
    pipes: [...AEP, ['sun', 'M486 96V156H240V176'], ['sun', 'M240 220V286H270V296']],
    labels: [[8, 292, 'buitenlucht'], [262, 140, 'geen gas', 'g']],
  },
  wpb: {
    under: ['kanaal'],
    parts: ['cv', 'wpb', 'vat', ['tap', 514, 186], 'sink'],
    pipes: [['air', 'M325 268V60'], ['warm', 'M212 288H296'], ['warm', 'M212 298H296'], ['cold', 'M212 368H300'], ['hot', 'M350 312H440V196H496V178H514V186'], ['hot', 'M440 312V316H486']],
    labels: [[452, 136, 'alleen warm tapwater', 'g'], [340, 44, 'afgekoelde lucht naar buiten'], [210, 280, 'lucht in huis'], [210, 360, 'koud water'], [534, 196, 'douche'], [515, 356, 'keuken', 'm']],
  },
};

export const ARIA: Record<string, string> = {
  hybride: 'Doorsnede van een huis met een hybride warmtepomp: buitenunit, binnenunit, cv-ketel en radiatoren',
  ae: 'Doorsnede van een huis met een all-electric warmtepomp: buitenunit, binnenunit, boilervat, radiator en vloerverwarming',
  zon: 'Doorsnede van een huis met een warmtepomp en zonnepanelen: panelen op het dak, omvormer, buitenunit, binnenunit, boilervat, radiator en vloerverwarming',
  wpb: 'Doorsnede van een huis met een warmtepompboiler: warmtepompdeel op een voorraadvat, luchtkanaal naar buiten, douche en keukenkraan; de bestaande verwarming blijft',
};

const C: Record<string, string> = { ln: '#141A2E', mut: '#5A6475', grn: '#1A7D55', hot: '#D6283A', cold: '#2F6FA8', sun: '#E0A100', tap: '#E58B4A', warm: '#F0B37E', air: '#6E9BC8' };
const TR: Record<string, string> = { hot: '#F3C1C6', cold: '#C9D8E8', sun: '#F6E3B0', tap: '#F5D6BC', warm: '#F6E0CC', air: '#DCE6F0' };

const box = (x: number, y: number, w: number, h: number, kind = 'w', r = 6) => {
  const f = kind === 'u' ? 'url(#dkB-gU)' : kind === 'g' ? '#EEF0F4' : 'url(#dkB-gW)';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${kind === 'g' ? '#9AA3B2' : C.ln}" stroke-width="2.5" filter="url(#dkB-sh)"/>`;
};
const cap = (x: number, y: number, w: number, h: number, r: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#dkB-gBo)" stroke="${C.ln}" stroke-width="2.5" filter="url(#dkB-sh)"/>` +
  `<rect x="${x + 6}" y="${y + 10}" width="6" height="${h - 20}" rx="3" fill="#fff" opacity=".55"/>`;
const fan = (cx: number, cy: number, r: number) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.ln}" stroke-width="2.5"/>` +
  `<g transform="translate(${cx} ${cy}) scale(${(r / 30).toFixed(3)})"><g class="fan"><circle r="27" fill="none"/><path d="M0 0-4-26a10 10 0 0 1 14 6ZM0 0 22 10a10 10 0 0 1-10 12ZM0 0-22 14a10 10 0 0 1-4-14Z" fill="${C.ln}"/></g></g>`;
const drops = (pts: number[][]) => `<g class="drip" stroke="${C.cold}" stroke-width="2" stroke-linecap="round">${pts.map(([x, y, l]) => `<path d="M${x} ${y}v${l}"/>`).join('')}</g>`;

const D: Record<string, (...a: number[]) => string> = {
  unit: () => box(36, 296, 120, 84, 'u', 8) + fan(80, 338, 30) + `<path d="M124 312v52M136 312v52M148 312v52" stroke="#9AA3B2" stroke-width="2"/>`,
  binnen: () => box(250, 296, 64, 70) + `<rect x="262" y="308" width="40" height="16" rx="3" fill="${C.ln}"/><circle class="led" cx="282" cy="346" r="6" fill="#1E9E6A"/>`,
  ketel: () => box(250, 172, 64, 80) +
    `<g class="vlamgroep" filter="url(#dkB-glow)"><path class="vlam" d="M282 240c-12-8-6-20 0-30 4 8 12 12 6 24-2 3-4 5-6 6Z" fill="${C.hot}"/><path class="vlam" d="M282 238c-5-4-3-10 0-14 2 4 6 6 3 11-1 1-2 2-3 3Z" fill="#FFC53D"/></g>` +
    `<text class="uit" x="282" y="200" text-anchor="middle" font-size="11" font-weight="800" fill="${C.mut}">UIT</text>`,
  boiler: () => cap(330, 168, 54, 112, 27),
  vat: () => cap(300, 300, 50, 76, 8),
  wpb: () => box(298, 270, 54, 30, 'u', 6) + fan(325, 285, 11),
  cv: () => box(222, 176, 46, 60, 'g', 5) + `<text x="245" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="${C.mut}">cv</text>`,
  omvormer: () => box(222, 176, 36, 44, 'w', 4) + `<path d="M229 199q5.5-9 11 0t11 0" fill="none" stroke="${C.sun}" stroke-width="2.5"/>`,
  kanaal: () => `<path d="M325 270V84" stroke="#E3E7ED" stroke-width="16"/><path d="M309 82h32" stroke="${C.ln}" stroke-width="4" stroke-linecap="round"/><path d="M317 62l8-8 8 8" fill="none" stroke="${C.cold}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  sink: () => `<path d="M486 316V306H500" fill="none" stroke="${C.ln}" stroke-width="4"/>${drops([[500, 312, 8], [496, 314, 6]])}<rect x="470" y="330" width="90" height="8" rx="2" fill="#CDD3DC"/>`,
  tap: (x, y) => `<path d="M${x - 10} ${y}h20l-4 8h-12Z" fill="${C.ln}"/>` + drops([[x - 6, y + 14, 8], [x, y + 14, 10], [x + 6, y + 14, 8]]),
  rad: (x, y, w, h) => {
    let fins = ''; for (let fx = x + 14; fx < x + w - 6; fx += 14) fins += `M${fx} ${y + 6}v${h - 12}`;
    const waves = [.28, .5, .72].map((f) => `<path d="M${x + w * f} ${y - 6}q5-5 0-10t0-10"/>`).join('');
    return box(x, y, w, h, 'w', 4) + `<path d="${fins}" stroke="${C.hot}" stroke-width="2"/>` +
      `<g class="heat" stroke="${C.hot}" stroke-width="2" fill="none" stroke-linecap="round">${waves}</g>`;
  },
  sun: () => {
    const cx = 596, cy = 34; let rays = '';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rays += `M${(cx + Math.cos(a) * 22).toFixed(1)} ${(cy + Math.sin(a) * 22).toFixed(1)}L${(cx + Math.cos(a) * 30).toFixed(1)} ${(cy + Math.sin(a) * 30).toFixed(1)}`; }
    return `<g class="zon" filter="url(#dkB-glow)"><circle cx="${cx}" cy="${cy}" r="14" fill="${C.sun}"/><g class="sunrays"><circle cx="${cx}" cy="${cy}" r="30" fill="none"/><path d="${rays}" stroke="${C.sun}" stroke-width="3" stroke-linecap="round"/></g></g>`;
  },
  panelen: () => `<g transform="translate(424 61) rotate(24.44)"><g fill="#141A2E" stroke="#2F6FA8" stroke-width="1.5">${[0, 48, 96, 144].map((x) => `<rect x="${x}" y="-19" width="44" height="16" rx="2"/>`).join('')}</g><path d="M22-19v16M70-19v16M118-19v16M166-19v16" stroke="#2F6FA8" stroke-width="1"/></g>`,
};

const shell = () =>
  `<rect class="sky" width="640" height="380"/>` +
  `<rect y="380" width="640" height="40" fill="url(#dkB-earth)"/><path d="M0 380H640" stroke="${C.ln}" stroke-width="3"/>` +
  `<rect x="200" y="150" width="400" height="230" fill="url(#dkB-room)"/>` +
  `<path d="M172 156 400 44 628 156 612 156 400 60 188 156Z" fill="url(#dkB-hatch)" stroke="${C.ln}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<rect x="190" y="150" width="10" height="230" fill="url(#dkB-hatch)" stroke="${C.ln}" stroke-width="2.5"/>` +
  `<rect x="600" y="150" width="10" height="230" fill="url(#dkB-hatch)" stroke="${C.ln}" stroke-width="2.5"/>` +
  `<rect x="200" y="261" width="400" height="9" fill="url(#dkB-hatch)" stroke="${C.ln}" stroke-width="2.5"/>` +
  `<path d="M200 150H600" stroke="${C.ln}" stroke-width="1.2" stroke-dasharray="3 4" opacity=".5"/>`;

const defs = `<defs>
<linearGradient id="dkB-gBo" x2="0" y2="1"><stop offset="0" stop-color="#F7C9CE"/><stop offset="1" stop-color="#CFE0F0"/></linearGradient>
<linearGradient id="dkB-gW" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EEF1F5"/></linearGradient>
<linearGradient id="dkB-gU" x2="0" y2="1"><stop offset="0" stop-color="#EEF1F5"/><stop offset="1" stop-color="#D2D9E3"/></linearGradient>
<linearGradient id="dkB-room" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEF1F6"/></linearGradient>
<filter id="dkB-sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#141A2E" flood-opacity=".18"/></filter>
<filter id="dkB-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<pattern id="dkB-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#E9EDF2"/><path d="M0 0V6" stroke="#AEB8C6" stroke-width="1.4"/></pattern>
<pattern id="dkB-earth" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="8" height="8" fill="#E3E7ED"/><path d="M0 0V8" stroke="#C3CAD5" stroke-width="2"/></pattern>
</defs>`;

const ice = () => {
  let s = '';
  for (let i = 0; i < 16; i++) {
    const x = ((i * 137) % 100) / 100 * 640, y = ((i * 71 + 13) % 100) / 100 * 378 + 8, sc = .6 + (i % 3) * .3;
    s += `<g style="animation-delay:${(i % 5) * -1.2}s"><path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${sc})" d="M0-7V7M-6.1-3.5 6.1 3.5M-6.1 3.5 6.1-3.5M-2-6 0-4 2-6M-2 6 0 4 2 6" stroke="#8CB6DE" stroke-width="1.4" stroke-linecap="round" fill="none"/></g>`;
  }
  return `<g class="ice" aria-hidden="true">${s}</g>`;
};

const pipe = ([t, d]: Pipe) => {
  const c = t === 'kp' ? 'hot' : t, kp = t === 'kp' ? ' kp' : '', thin = c === 'air' || c === 'warm';
  const glow = c === 'hot' || c === 'sun' ? ' filter="url(#dkB-glow)"' : '';
  return `<path class="trk" d="${d}" fill="none" stroke="${TR[c]}" stroke-width="${thin ? 4.4 : 8}" stroke-linejoin="round"/>` +
    `<path class="core${kp}" d="${d}" fill="none" stroke="${C[c]}" stroke-width="${thin ? 2.5 : 3}" stroke-linejoin="round"${glow}/>` +
    `<path class="flow${kp}" d="${d}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".95"/>`;
};
const label = ([x, y, t, c]: Label) =>
  `<text x="${x}" y="${y}" font-size="${c === 'g' ? 12 : 11.5}" font-weight="${c === 'g' ? 800 : 700}" fill="${c === 'g' ? C.grn : C.mut}"${c === 'm' ? ' text-anchor="middle"' : ''}>${t}</text>`;
const part = (p: Part, i: number) => {
  const [k, ...a] = (Array.isArray(p) ? p : [p]) as [string, ...number[]];
  return `<g class="pt" style="--i:${i}">${D[k](...a)}</g>`;
};

export function doorsnede(sys: string): string {
  const S = SC[sys];
  return `<svg viewBox="0 0 640 420" role="img" aria-label="${ARIA[sys]}" font-family="Archivo,sans-serif" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto">${defs}` +
    shell() + (S.under || []).map((k) => D[k]()).join('') + S.pipes.map(pipe).join('') +
    S.parts.map(part).join('') + S.labels.map(label).join('') + ice() + '</svg>';
}
