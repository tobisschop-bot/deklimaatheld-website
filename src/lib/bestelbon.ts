// Compacte productdata voor de mobiele bestelbon op /offerte/: alleen wat de browser nodig heeft.
// Komt uit dezelfde databestanden als de configurators en de desktopbestelbon (DkOfferte).
import { configurators } from '../data/configurator';
import { warmtepompen, fotoCrop } from '../data/warmtepompen';
import { aircos } from '../data/aircos';

const map = <T, R>(xs: T[], key: (x: T) => string, val: (x: T) => R) => Object.fromEntries(xs.map((x) => [key(x), val(x)]));

export const bonWarmtepompen = map(warmtepompen, (w) => w.slug, (w) => {
  const c = configurators[w.slug];
  return {
    naam: w.name,
    img: c?.img || (w.photo ? w.img : ''),
    href: w.page || '/warmtepompen/',
    isde: w.isde,
    from: w.from,
    kleuren: c ? map(c.kleuren, (k) => k.id, (k) => ({ n: k.name, hex: k.hex, img: k.img || '' })) : {},
    uitv: c ? map(c.uitvoeringen, (u) => u.id as string, (u) => ({ n: u.name, p: u.price, b: u.needsBoiler })) : {},
    verm: c?.vermogens ? map(c.vermogens, (v) => v.label, (v) => v.prijs ?? {}) : null,
    boilers: c ? map(c.boilers, (b) => b.id, (b) => ({ n: `${b.naam ? b.naam + ' · ' : ''}${b.liters} liter`, sub: b.persons, p: b.price })) : {},
  };
});

const kw = (n: number) => `${n.toFixed(1).replace('.', ',')} kW`;
export const bonAircos = map(aircos, (a) => a.slug, (a) => ({
  naam: a.naam,
  img: a.img || '',
  href: `/airco/${a.slug}/`,
  kleuren: map(a.kleuren, (k) => k.id, (k) => ({ n: k.naam, hex: k.hex, img: k.img || '', t: k.toeslag })),
  verm: map(a.vermogens, (v) => kw(v.kw), (v) => ({ p: v.prijs, m2: v.m2 })),
}));

export const bonCrop = fotoCrop;
