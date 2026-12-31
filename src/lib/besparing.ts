// Gasbesparing per jaar voor een referentiewoning, met hetzelfde rekenmodel als de besparingscheck.
// Zelfde uitgangspunten als de desktopconfigurator (DkConfigurator).
import { bereken } from './rekenmodel';

export const REFERENTIE = { gasM3: 1200, personen: 3, label: 'rijtjeshuis' };
export const JAREN = [1, 3, 7, 10];

export const besparingPerJaar = (uitvoering: 'hybride' | 'all-electric') => {
  const u = bereken({ soort: 'lucht-water', uitvoering, gasM3: REFERENTIE.gasM3, personen: REFERENTIE.personen });
  return Math.round((u.nettoZonderInvestering * 12) / 10) * 10;
};
