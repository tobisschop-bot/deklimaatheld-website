// Indicatieve opbrengst van een set zonnepanelen. Zelfde som als de desktopconfigurator (DkZpSamenstellen).
import { reken, panelen } from '../data/zonnepanelen';

export function opbrengst(n: number, paneel = 'beste', dak = 'schuin', ligging = 'zuid') {
  const wp = panelen.find((p) => p.id === paneel)!.wp;
  const kwp = (n * wp) / 1000;
  const kwh = Math.round((kwp * 1000 * (reken.kwhPerWp[dak]?.[ligging] ?? 0.8)) / 10) * 10;
  return { wp, kwp, kwh, euro: Math.round((kwh * reken.stroomprijs) / 10) * 10, m2: Math.round(n * reken.m2PerPaneel) };
}
export const nl = (x: number, d = 0) => (d ? x.toFixed(d).replace('.', ',') : x.toLocaleString('nl-NL'));
