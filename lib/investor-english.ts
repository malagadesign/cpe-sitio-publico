// Match known Spanish source text, not the position of a live filing in a list.
const translations: Record<string, string> = {
  "fec. celeb.: 01-09-2026 - tema: 3 - acta de órgano de administración (directorio)": "MEETING DATE: 09-01-2026 – SUBJECT: 3 – MINUTES OF THE MANAGEMENT BODY (BOARD OF DIRECTORS)",
  "fecha: 01-09-2026 - obligaciones negociables (on) - art. 10 lon": "DATE: 09-01-2026 – CORPORATE NOTES (ON) – SECTION 10, NEGOTIABLE OBLIGATIONS LAW (LON)",
  "2 - - aviso de resultado de colocación": "2 – NOTICE OF PLACEMENT RESULTS",
  "obligaciones negociables clase vi garantizadas por hasta usd 20 millones, ampliable a usd 30 millones": "Class VI Secured Corporate Notes for up to USD 20 million, expandable to USD 30 million",
  "obligaciones negociables clase vii por hasta usd 10 millones, ampliables por hasta usd 25 millones de manera conjunta con las on clase viii": "Class VII Corporate Notes for up to USD 10 million, expandable up to USD 25 million jointly with the Class VIII Notes",
  "obligaciones negociables clase ix garantizadas por hasta usd 15 millones, ampliables hasta usd 30 millones": "Class IX Secured Corporate Notes for up to USD 15 million, expandable up to USD 30 million",
  "on clase vii y viii — aviso de resultados": "Class VII and VIII Notes — Notice of Results",
  "memoria y estados financieros 2025": "Annual Report and Financial Statements 2025",
  "eeff condensados intermedios — sep 2025": "Condensed Interim Financial Statements — Sep 2025",
  "eeff condensados intermedios — jun 2025": "Condensed Interim Financial Statements — Jun 2025",
  "mandato del comité de auditoría": "Audit Committee Charter",
  "mandato del comité de compensaciones": "Compensation Committee Charter",
  "mandato del comité de reservas, salud, seguridad y ambiente": "Reserves, Health, Safety and Environment Committee Charter",
  "política de denuncia de irregularidades": "Whistleblower Policy",
  "largo plazo": "Long-term",
  "corto plazo": "Short-term",
  "positiva": "Positive",
  "negativa": "Negative",
  "estable": "Stable",
  "confirma": "AFFIRMED",
  "sube": "UPGRADED",
  "baja": "DOWNGRADED",
  "presidente": "Chairman",
  "president": "Chairman",
  "vicepresidente": "Vice Chairman",
  "vice president": "Vice Chairman",
  "gerente general": "General Manager",
  "director no independiente": "Non-independent director",
  "director titular": "Director",
  "directora titular": "Director",
  "síndico titular": "Statutory Auditor",
  "síndica titular": "Statutory Auditor",
  "síndico suplente": "Alternate Statutory Auditor",
  "síndica suplente": "Alternate Statutory Auditor",
}

export function investorEnglish(source: string, fallback?: string): string {
  const key = source.trim().replace(/\s+/g, ' ').toLowerCase()
  return Object.hasOwn(translations, key) ? translations[key] : fallback || source
}

export function englishDate(iso: string): string {
  const match = iso.match(/^\d{4}-\d{2}-\d{2}/)
  if (!match) return iso
  const date = new Date(match[0] + 'T00:00:00Z')
  return Number.isNaN(date.valueOf()) ? iso : date.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
}
