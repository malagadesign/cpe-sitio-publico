import Image from 'next/image'
import { getCmsState } from '@/lib/cms'
import { fetchBlockPhotosBySlug, fetchOperationsBlocks, sumWellsFromBlocks } from '@/lib/content-fetch'
import { OPS_BLOCKS_FALLBACK, englishBlock } from '@/lib/ops-blocks-fallback'
import { getEffectiveLang } from '@/lib/lang'
import { formatNumber } from '@/lib/format'
import { formatFigures, PRODUCTION_1Q2026, productionMixRatio } from '@/lib/production'
import OpsWherePanel from '@/components/OpsWherePanel'

export const revalidate = 60

const esMetadata = {
  title: 'Operaciones | Crown Point Energy',
  description: 'Ocho concesiones en tres cuencas. Explotación y exploración de petróleo liviano y gas natural en Argentina.',
  alternates: { canonical: 'https://crownpointenergy.com/operaciones' },
}

export async function generateMetadata() {
  if (getEffectiveLang((await getCmsState()).lang) === 'es') return esMetadata
  return {
    ...esMetadata,
    title: "Operations | Crown Point Energy",
    description: "Eight concessions across three basins. Production and exploration of light crude oil and natural gas in Argentina.",
  }
}

export default async function OperacionesPage() {
  const [s, fetchedBlocks, photosBySlug] = await Promise.all([
    getCmsState(),
    fetchOperationsBlocks(),
    fetchBlockPhotosBySlug(),
  ])
  const allBlocks = fetchedBlocks.length > 0 ? fetchedBlocks : OPS_BLOCKS_FALLBACK

  const wells = sumWellsFromBlocks(fetchedBlocks)
  const f = s.fields
  const fe = s.fieldsEn
  const lang = await getEffectiveLang(s.lang as 'es' | 'en')
  const heroImg = f['hero.operaciones.img'] || '/operaciones/hero.webp'

  // Dejar que las instalaciones con el texto inicial de Supabase usen la nueva bajada.
  const ledeEs = f['page.operaciones.lede']?.trim()
  const ledeEn = fe['page.operaciones.lede']?.trim()
  const introEs = !ledeEs || ledeEs === 'Una cartera diversificada de áreas productivas y exploratorias, distribuidas estratégicamente entre el centro y el sur de Argentina.'
    ? 'Explotaciones y exploraciones de petróleo liviano y gas natural en áreas estratégicas de la región centro y sur de Argentina.'
    : ledeEs.replace('gas natural y crudo liviano', 'petróleo liviano y gas natural')
  const introEn = !ledeEn || ledeEn === 'A diversified portfolio of producing assets with development and exploration upside, strategically distributed across central and southern Argentina.'
    ? "Production and exploration of light crude oil and gas in strategic areas of central and southern Argentina."
    : ledeEn.replace(/^(Natural gas and light crude|Light oil and natural gas) production and exploration/, 'Production and exploration of light crude oil and gas')

  const kpis = [
    {
      labelEs: 'Operación',
      labelEn: 'Operations',
      val: f['ops.kpi.acreage'] || '372k',
      unitEs: 'hectáreas',
      unitEn: 'hectares',
      metaEs: `${f['kpi.blocks.value'] || '8'} concesiones`,
      metaEn: `${f['kpi.blocks.value'] || '8'} concessions`,
    },
    {
      labelEs: 'Pozos productores',
      labelEn: 'Producing wells',
      val: String(wells.activos || 706),
      unitEs: 'activos',
      unitEn: 'active',
      metaEs: `${wells.inyectores || 235} inyectores en operación`,
      metaEn: `${wells.inyectores || 235} injectors in operation`,
    },
    {
      labelEs: 'Producción promedio',
      labelEn: 'Average production',
      val: lang === 'en'
        ? (f['ops.kpi.production'] || formatNumber(PRODUCTION_1Q2026.avgBoePerDay, 'en')).replace(/(\d)\.(?=\d{3}\b)/g, '$1,')
        : formatFigures(f['ops.kpi.production'] || formatNumber(PRODUCTION_1Q2026.avgBoePerDay, 'es')),
      unitEs: PRODUCTION_1Q2026.unit,
      unitEn: PRODUCTION_1Q2026.unit,
      metaEs: f['ops.kpi.production.meta'] || `Producción · Q1 2026`,
      metaEn: fe['ops.kpi.production.meta'] || `Production · Q1 2026`,
    },
    {
      labelEs: 'Mix producción',
      labelEn: 'Production mix',
      val: productionMixRatio(f['ops.kpi.mix']),
      unitEs: 'petróleo / gas',
      unitEn: 'oil/gas',
      metaEs: 'Balance petróleo/gas',
      metaEn: 'Oil/gas split',
    },
  ]

  return (
    <div className="ops-page">
      <section className="hero ops-hero" data-cpe-section="hero">
        <div className="ops-hero-media">
          <Image
            src={heroImg}
            alt={lang === 'es' ? 'Yacimiento y operaciones de Crown Point Energía en Argentina' : "Crown Point Energía field and operations in Argentina"}
            fill
            priority
            className="ops-hero-img"
            sizes="100vw"
          />
          <div className="ops-hero-veil" />
        </div>
        <div className="container ops-hero-content">
          <p className="ops-hero-eyebrow">
            <span className="lang-es" aria-hidden={lang !== 'es'}>Escala</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>Portfolio</span>
          </p>
          <h1 className="ops-hero-title">
            <span className="lang-es" aria-hidden={lang !== 'es'}>Ocho concesiones en tres cuencas</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>Eight concessions across three basins</span>
          </h1>
          <p className="ops-hero-lede">
            <span className="lang-es" aria-hidden={lang !== 'es'}>{introEs}</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>{introEn}</span>
          </p>
        </div>
      </section>

      <section className="ops-kpis" data-cpe-section="kpis">
        <div className="container">
          <div className="ops-kpi-grid">
            {kpis.map((k, i) => (
              <div className="ops-kpi" key={i}>
                <p className="ops-kpi-label">
                  <span className="lang-es" aria-hidden={lang !== 'es'}>{k.labelEs}</span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>{k.labelEn}</span>
                </p>
                <p className="ops-kpi-value">{k.val}</p>
                <p className="ops-kpi-unit">
                  <span className="lang-es" aria-hidden={lang !== 'es'}>{k.unitEs}</span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>{k.unitEn}</span>
                </p>
                <p className="ops-kpi-meta">
                  <span className="lang-es" aria-hidden={lang !== 'es'}>{k.metaEs}</span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>{k.metaEn}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ops-where" id="mapa" data-cpe-section="mapa">
        <div className="container">
          <div className="ops-where-frame">
            <h2 className="ops-where-title">
              <span className="lang-es" aria-hidden={lang !== 'es'}>Dónde estamos</span>
              <span className="lang-en" aria-hidden={lang !== 'en'}>Where we operate</span>
            </h2>
            <p className="ops-where-hint">
              <span className="lang-es" aria-hidden={lang !== 'es'}>
                Haz clic sobre los yacimientos para más información.
              </span>
              <span className="lang-en" aria-hidden={lang !== 'en'}>
                Click on a field for more information.
              </span>
            </p>
            <OpsWherePanel blocks={lang === 'en' ? allBlocks.map(englishBlock) : allBlocks} lang={lang} photosBySlug={photosBySlug} />
          </div>
        </div>
      </section>
    </div>
  )
}
