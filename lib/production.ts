// Single source of truth for the production figures shown on home,
// inversores and operaciones. All three pages must read from here — do not
// hardcode these numbers again in a page component.
export const PRODUCTION_1Q2026 = {
  avgBoePerDay: 8672,
  unit: 'boe/d',
  period: '1Q 2026',
  /** % líquidos / petróleo */
  oilPct: 84,
  /** % gas */
  gasPct: 16,
} as const

export function productionMixLabel(lang: 'es' | 'en'): string {
  const { oilPct, gasPct } = PRODUCTION_1Q2026
  return lang === 'es'
    ? `${oilPct}% petróleo · ${gasPct}% gas`
    : `${oilPct}% oil · ${gasPct}% gas`
}

/** Mix KPI en el mismo orden que productionMixLabel: petróleo / gas. */
export function productionMixRatio(cmsValue?: string): string {
  const { oilPct, gasPct } = PRODUCTION_1Q2026
  // El CMS anterior guardaba la proporción del trimestre en orden gas/petróleo.
  const ratio = cmsValue?.replace(/\s/g, '')
  return ratio && ratio !== `${gasPct}/${oilPct}` ? ratio : `${oilPct}/${gasPct}`
}

/** Punto de miles y unidades de producción en minúscula. */
export function formatFigures(text: string): string {
  return text
    .replace(/(\d),(?=\d{3}(?!\d))/g, '$1.')
    .replace(/\bBbl\/d\b/g, 'bbl/d')
    .replace(/\bBoe\/d\b/g, 'boe/d')
}
