// Koppelt de panelenschuif (ZonSchuif) aan het dak (ZonDak).
export function koppelSchuif(root: HTMLElement, wijzig: (n: number) => void) {
  const inp = root.querySelector<HTMLInputElement>('[data-n]')!;
  const min = Number(inp.min), max = Number(inp.max);
  const zet = (n: number) => {
    const v = Math.min(max, Math.max(min, Math.round(n) || min));
    inp.value = String(v);
    inp.style.setProperty('--p', ((v - min) / (max - min)) * 100 + '%');
    root.querySelectorAll('[data-huis]').forEach((h) => h.querySelectorAll('[data-slot]').forEach((s, i) => s.classList.toggle('is-aan', i < v)));
    wijzig(v);
  };
  inp.addEventListener('input', () => zet(Number(inp.value)));
  root.querySelector('[data-min]')!.addEventListener('click', () => zet(Number(inp.value) - 1));
  root.querySelector('[data-plus]')!.addEventListener('click', () => zet(Number(inp.value) + 1));
  return zet;
}
