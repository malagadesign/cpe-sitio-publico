import { investorEnglish } from '@/lib/investor-english'
import { createSupabaseServerAdminClient } from '@/lib/supabase'
import { getEffectiveLang } from '@/lib/lang'

export const dynamic = 'force-dynamic'

const esMetadata = {
  title: 'Buscar | Crown Point Energy',
  description: 'Buscá comunicados, operaciones y documentos de Crown Point Energy.',
  alternates: { canonical: 'https://crownpointenergy.com/buscar' },
  robots: { index: false, follow: true },
}

export async function generateMetadata() {
  if (getEffectiveLang('es') === 'es') return esMetadata
  return {
    ...esMetadata,
    title: "Search | Crown Point Energy",
    description: "Search Crown Point Energy press releases, operations and documents.",
  }
}

type Result = { title: string; snippet: string; href: string; kind: string }

async function search(q: string, lang: 'es' | 'en'): Promise<Result[]> {
  if (!q.trim()) return []
  const db = createSupabaseServerAdminClient()
  const en = lang === 'en'
  const like = `%${q}%`

  const [comunicados, operaciones, documentos, hechos] = await Promise.all([
    db.from('comunicados')
      .select('id, titulo_es, resumen_es, titulo_en, resumen_en')
      .eq('publicado', true)
      .or(en ? `titulo_es.ilike.${like},resumen_es.ilike.${like},titulo_en.ilike.${like},resumen_en.ilike.${like}` : `titulo_es.ilike.${like},resumen_es.ilike.${like}`)
      .limit(8),
    db.from('operations_blocks')
      .select('slug, titulo, lede_es, lede_en')
      .eq('activo', true)
      .or(en ? `titulo.ilike.${like},lede_es.ilike.${like},lede_en.ilike.${like}` : `titulo.ilike.${like},lede_es.ilike.${like}`)
      .limit(8),
    db.from('documentos')
      .select('id, titulo_es, titulo_en')
      .eq('publico', true)
      .or(en ? `titulo_es.ilike.${like},titulo_en.ilike.${like}` : `titulo_es.ilike.${like}`)
      .limit(8),
    db.from('cnv_hechos')
      .select('doc_id, descripcion, pdf_url')
      .ilike('descripcion', like)
      .limit(8),
  ])

  const results: Result[] = []
  for (const c of comunicados.data ?? []) {
    results.push({ title: (en && c.titulo_en) || c.titulo_es, snippet: (en && c.resumen_en) || c.resumen_es || '', href: `/comunicados/${c.id}`, kind: en ? 'Press release' : 'Comunicado' })
  }
  for (const o of operaciones.data ?? []) {
    results.push({ title: o.titulo, snippet: (en && o.lede_en) || o.lede_es || '', href: `/operaciones#${o.slug}`, kind: en ? 'Operations' : 'Operaciones' })
  }
  for (const d of documentos.data ?? []) {
    results.push({ title: en ? investorEnglish(d.titulo_es, d.titulo_en) : d.titulo_es, snippet: '', href: `/inversores`, kind: en ? 'Document' : 'Documento' })
  }
  for (const h of hechos.data ?? []) {
    results.push({ title: en ? investorEnglish(h.descripcion) : h.descripcion, snippet: '', href: h.pdf_url ?? '/inversores#hechos-cnv', kind: en ? 'CNV material event' : 'Hecho relevante CNV' })
  }
  return results
}

export default async function BuscarPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q ?? ''
  const lang = getEffectiveLang('es')
  const results = q ? await search(q, lang) : []

  return (
    <section className="section" style={{ minHeight: '60vh' }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <h1 className="section-title" style={{ marginTop: 14, marginBottom: 24 }}>
          {q ? (
            <>
              <span className="lang-es" aria-hidden={lang !== 'es'}>Resultados para &ldquo;{q}&rdquo;</span>
              <span className="lang-en" aria-hidden={lang !== 'en'}>Results for &ldquo;{q}&rdquo;</span>
            </>
          ) : (
            <>
              <span className="lang-es" aria-hidden={lang !== 'es'}>¿Qué estás buscando?</span>
              <span className="lang-en" aria-hidden={lang !== 'en'}>What are you looking for?</span>
            </>
          )}
        </h1>

        <form action="/buscar" style={{ marginBottom: 32, display: 'flex', gap: 8 }}>
          <input
            type="search" name="q" defaultValue={q}
            placeholder={lang === 'es' ? 'Buscar comunicados, operaciones, documentos…' : "Search press releases, operations, documents…"}
            style={{ flex: 1, fontSize: 14, padding: '10px 14px', border: '1px solid var(--rule)', borderRadius: 'var(--r-md)', background: 'var(--surface)', color: 'var(--fg)' }}
          />
          <button type="submit" className="btn btn-primary" style={{ fontSize: 14, padding: '10px 20px' }}>{lang === 'en' ? 'Search' : 'Buscar'}</button>
        </form>

        {q && results.length === 0 && (
          <p style={{ color: 'var(--fg-muted)', fontSize: 14 }}>
            <span className="lang-es" aria-hidden={lang !== 'es'}>Sin resultados. Probá con otro término.</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>No results. Try another term.</span>
          </p>
        )}

        <div style={{ display: 'grid', gap: 12 }}>
          {results.map((r, i) => (
            <a
              key={i}
              href={r.href}
              target={r.href.startsWith('http') ? '_blank' : undefined}
              rel={r.href.startsWith('http') ? 'noreferrer' : undefined}
              style={{
                display: 'block', padding: '16px 18px', border: '1px solid var(--rule)', borderRadius: 'var(--r-lg)',
                textDecoration: 'none', color: 'var(--fg)', background: 'var(--surface)',
              }}
            >
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>{r.kind}</span>
              <div style={{ fontSize: 15, fontWeight: 500, marginTop: 4 }}>{r.title}</div>
              {r.snippet && <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>{r.snippet}</div>}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
