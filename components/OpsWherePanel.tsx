'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import ArgentinaMap from '@/components/ArgentinaMap'
import type { BlockPhoto, OperationsBlock } from '@/lib/content-fetch'
import { formatFigures } from '@/lib/production'

function presentOpsCopy(text: string): string {
  return formatFigures(text)
    .replaceAll('Cuenca San Jorge', 'Cuenca del Golfo San Jorge')
    .replaceAll('95 WI', '95 % WI')
    .replaceAll('crudo mediano', 'petróleo mediano')
}

// Admitir tanto las etiquetas del CMS anterior como las ya actualizadas.
function fieldChips(slug: string, chips: string[], lang: 'es' | 'en'): string[] {
  const oil = lang === 'es' ? 'Petróleo' : 'Oil'
  const labels = chips.map(chip => {
    const label = chip.trim()
    if (lang === 'en') {
      const names: Record<string, string> = {
        '95 % WI': '95% WI', '95 WI': '95% WI', 'Operador': 'Operator',
        'Operador / Operator': 'Operator', '100% Operador': '100% · Operator',
        '100% Operador / Operator': '100% · Operator', '2 concesiones': '2 concessions',
        'Exploratorio': 'Exploration', 'Exploratorio / Exploration': 'Exploration',
      }
      if (Object.hasOwn(names, label)) return names[label]
    }
    if (slug === 'tordillo' && /^(Crudo|Petróleo) & Gas( \/ Oil & Gas)?$/i.test(label)) {
      return lang === 'es' ? 'Petróleo & Gas' : 'Crude Oil & Gas'
    }
    if (slug === 'piedra' && /^(Crudo|Petróleo) pesado( \/ Heavy (crude|oil))?$/i.test(label)) {
      return lang === 'es' ? 'Petróleo pesado' : 'Heavy Crude'
    }
    if (slug === 'chanares') {
      if (/^(Petróleo|Oil)$/i.test(label)) return oil
      if (/^(Medium (crude|oil) · )?(Crudo|Petróleo) mediano$/i.test(label)) {
        return lang === 'es' ? 'Petróleo mediano' : 'Medium crude'
      }
      return label.replace(/^JV\b/i, 'Joint Venture')
    }
    return chip
  })
  if (slug === 'chanares' && !labels.includes(oil)) {
    const joint = labels.findIndex(label => label.startsWith('Joint Venture'))
    labels.splice(joint < 0 ? labels.length : joint, 0, oil)
  }
  return labels
}

const EXPLORACION = new Set(['cerro'])

/** Figma trata Chañares + PPC como una sola card. */
const MAP_TO_CARD: Record<string, string> = {
  ppc: 'chanares',
  chanares: 'chanares',
  tordillo: 'tordillo',
  piedra: 'piedra',
  cerro: 'cerro',
}

/** Figma bottom photos per selección (Operaciones variants). */
const FALLBACK_PHOTOS: Record<string, string> = {
  tordillo: '/operaciones/block-tordillo.webp',
  piedra: '/operaciones/block-piedra.webp',
  chanares: '/operaciones/block-chanares.webp',
  cerro: '/operaciones/block-cerro.webp',
}

function highlightBlocks(activeId: string | null): string[] {
  if (activeId === 'chanares') return ['chanares', 'ppc']
  if (!activeId) return []
  return [activeId]
}

export default function OpsWherePanel({
  blocks,
  lang,
  photosBySlug = {},
}: {
  blocks: OperationsBlock[]
  lang: 'es' | 'en'
  photosBySlug?: Record<string, BlockPhoto[]>
}) {
  const cardBlocks = useMemo(
    () => blocks.filter(b => b.slug !== 'ppc'),
    [blocks],
  )
  const defaultId =
    cardBlocks.find(b => b.slug === 'tordillo')?.slug ?? cardBlocks[0]?.slug ?? null
  const [activeId, setActiveId] = useState<string | null>(defaultId)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined

    /** Selecciona el yacimiento del hash y deja visible la sección “Dónde estamos”. */
    function applyHash(): boolean {
      const hash = window.location.hash.replace(/^#/, '')
      if (!hash) return false
      const mapped = MAP_TO_CARD[hash] ?? hash
      if (!cardBlocks.some(b => b.slug === mapped)) return false
      setActiveId(mapped)
      if (timer) clearTimeout(timer)
      // Espera al commit y a que Next termine su propio scroll al hash.
      timer = setTimeout(() => {
        document.getElementById('mapa')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
      return true
    }

    /**
     * Links a /operaciones#<yacimiento> estando ya en /operaciones (header, footer, etc.):
     * Next no dispara hashchange, así que los resolvemos acá.
     */
    function onDocumentClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || a.target === '_blank') return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname.replace(/\/$/, '') !== window.location.pathname.replace(/\/$/, '')) return
      const hash = url.hash.replace(/^#/, '')
      const mapped = MAP_TO_CARD[hash] ?? hash
      if (!hash || !cardBlocks.some(b => b.slug === mapped)) return
      e.preventDefault()
      e.stopPropagation()
      window.history.pushState(null, '', `#${hash}`)
      applyHash()
    }

    applyHash()
    window.addEventListener('hashchange', applyHash)
    document.addEventListener('click', onDocumentClick, true)
    return () => {
      if (timer) clearTimeout(timer)
      window.removeEventListener('hashchange', applyHash)
      document.removeEventListener('click', onDocumentClick, true)
    }
  }, [cardBlocks])

  const active = useMemo(
    () => cardBlocks.find(b => b.slug === activeId) ?? cardBlocks[0] ?? null,
    [cardBlocks, activeId],
  )

  function selectBlock(mapId: string) {
    const cardId = MAP_TO_CARD[mapId] ?? mapId
    if (!cardBlocks.some(b => b.slug === cardId)) return
    setActiveId(cardId)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${cardId}`)
    }
  }

  function handleMapClick(e: React.MouseEvent<HTMLDivElement>) {
    const el = (e.target as Element).closest('[data-block]')
    const id = el?.getAttribute('data-block')
    if (id) selectBlock(id)
  }

  const isExploracion = active ? EXPLORACION.has(active.slug) : false
  const rawTitle = active?.titulo ?? ''
  // Figma: "Chañares / Herrados / PPCO" → "Chañares" y "Herrados / PPCO" (la "/" se conserva).
  // Resto de títulos: los separadores · • – — | se descartan y cada tramo va en su línea.
  const titleLines = (rawTitle.includes('/')
    ? [rawTitle.split(/\s+/)[0], rawTitle.split(/\s+/).slice(1).join(' ')]
    : rawTitle.split(/\s*[·•–—|]+\s*/)
  )
    .map(s => s.trim())
    .filter(Boolean)
  const rawChips = Array.isArray(active?.chips)
    ? active!.chips
    : typeof active?.chips === 'string'
      ? (() => {
          try {
            return JSON.parse(active!.chips as unknown as string) as string[]
          } catch {
            return []
          }
        })()
      : []

  const slug = active?.slug ?? 'tordillo'
  const chips = fieldChips(slug, Array.isArray(rawChips) ? rawChips : [], lang)
  const cmsPhoto = photosBySlug[slug]?.[0]
  const photoSrc = cmsPhoto?.url || FALLBACK_PHOTOS[slug] || FALLBACK_PHOTOS.tordillo
  const photoAlt =
    (lang === 'es' && cmsPhoto?.alt) ||
    (lang === 'es'
      ? `Vista del yacimiento ${active?.titulo ?? ''}`
      : `View of the ${active?.titulo ?? ''} field`)

  const mapRef = useRef<HTMLDivElement>(null)

  /** Ajusta la tarjeta blanca de cada callout seleccionado al tamaño real de su texto. */
  useEffect(() => {
    const root = mapRef.current
    if (!root) return
    const ids = highlightBlocks(activeId)
    const PAD_X = 14
    const PAD_Y = 10

    function layout() {
      root!.querySelectorAll<SVGGElement>('.ar-block').forEach(g => {
        if (!ids.includes(g.getAttribute('data-block') ?? '')) return
        const frame = g.querySelector<SVGRectElement>('.ar-callout-frame')
        if (!frame) return
        let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity
        g.querySelectorAll<SVGTextElement>('text').forEach(t => {
          const b = t.getBBox()
          if (!b.width) return
          x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y)
          x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height)
        })
        if (!isFinite(x1)) return
        frame.setAttribute('x', String(x1 - PAD_X))
        frame.setAttribute('y', String(y1 - PAD_Y))
        frame.setAttribute('width', String(x2 - x1 + PAD_X * 2))
        frame.setAttribute('height', String(y2 - y1 + PAD_Y * 2))
        frame.setAttribute('rx', '14')
      })
    }

    layout()
    // Las fuentes web cambian el ancho del texto al cargar.
    document.fonts?.ready.then(layout)
  }, [activeId])

  const activeMapBlocks = highlightBlocks(activeId)
  const hi = activeMapBlocks.length
    ? `:is(${activeMapBlocks.map(id => `.ops-map-visual svg [data-block="${id}"]`).join(', ')})`
    : '.ops-map-visual svg [data-block="__none__"]'

  return (
    <div className="ops-where-grid">
      <div>
        <p className="ops-where-result">
          <span className="lang-es" aria-hidden={lang !== 'es'}>1 resultado</span>
          <span className="lang-en" aria-hidden={lang !== 'en'}>1 result</span>
        </p>
        {active && (
          <article className="ops-card" id={`yacimiento-${active.slug}`} aria-live="polite">
            <div className="ops-card-tags">
              <p className="ops-card-tag">
                <span className="lang-es" aria-hidden={lang !== 'es'}>
                  {isExploracion ? 'Áreas exploratorias' : 'Áreas productivas'}
                </span>
                <span className="lang-en" aria-hidden={lang !== 'en'}>
                  {isExploracion ? 'Exploration areas' : 'Producing areas'}
                </span>
              </p>
              <p className="ops-card-tag ops-card-tag--accent">
                <span className="lang-es" aria-hidden={lang !== 'es'}>
                  {isExploracion ? 'Exploración' : 'Explotación'}
                </span>
                <span className="lang-en" aria-hidden={lang !== 'en'}>
                  {isExploracion ? 'Exploration' : 'Production'}
                </span>
              </p>
            </div>

            <p className="ops-card-eyebrow">{active.eyebrow}</p>
            <h3 className="ops-card-title">
              {titleLines.length > 1
                ? titleLines.map((line, i) => (
                    <span key={i} style={{ display: 'block' }}>{line}</span>
                  ))
                : active.titulo}
            </h3>

            <p className="ops-card-lede">
              <span className="lang-es" aria-hidden={lang !== 'es'}>{presentOpsCopy(active.lede_es)}</span>
              <span className="lang-en" aria-hidden={lang !== 'en'}>{active.lede_en}</span>
            </p>

            {chips.length > 0 && (
              <div className="ops-card-chips">
                {chips.map((chip, i) => (
                  <span className="ops-card-chip" key={i}>{lang === 'en' ? chip : presentOpsCopy(chip)}</span>
                ))}
              </div>
            )}

            <p className="ops-card-body-title">
              <span className="lang-es" aria-hidden={lang !== 'es'}>
                {active.card_title_es || (isExploracion ? 'Detalle del bloque' : 'Producción consolidada')}
              </span>
              <span className="lang-en" aria-hidden={lang !== 'en'}>
                {active.card_title_en || (isExploracion ? 'Block detail' : 'Consolidated production')}
              </span>
            </p>
            <div className="ops-card-body">
              {(lang === 'es' ? (active.body_es ?? []) : (active.body_en ?? [])).map((para, i) => (
                <p key={i}>{lang === 'en' ? para : presentOpsCopy(para)}</p>
              ))}
            </div>

            {(active.stats ?? []).length > 0 && (
              <>
                <hr className="ops-card-divider" />
                <ul className="ops-card-stats">
                  {(active.stats ?? []).map((stat, i) => (
                    <li key={i}>
                      <span className="label">
                        <span className="lang-es" aria-hidden={lang !== 'es'}>{stat.label_es}</span>
                        <span className="lang-en" aria-hidden={lang !== 'en'}>{stat.label_en}</span>
                      </span>
                      {': '}
                      <span>{lang === 'en' ? stat.val_en || stat.val : presentOpsCopy(stat.val)}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </article>
        )}
      </div>

      <div className="ops-map-col">
        <div
          ref={mapRef}
          className="ops-map-visual"
          onClick={handleMapClick}
          role="group"
          aria-label={lang === 'es' ? 'Mapa de yacimientos' : 'Field map'}
        >
          <style>{`
            ${hi} .ar-dot {
              filter: brightness(1.2);
              stroke: #ceef7b;
              stroke-width: 2;
            }
            /* Tarjeta blanca que encierra el yacimiento seleccionado */
            ${hi} .ar-callout-frame {
              opacity: 1;
              fill: #ffffff;
              stroke: none;
              filter: drop-shadow(0 6px 14px rgba(5, 8, 30, 0.35));
            }
            ${hi} .ar-label,
            ${hi} .ar-label--stack {
              fill: #1b1f4d;
              font-weight: 700;
            }
            ${hi} .ar-sublabel {
              fill: #7f85b9;
            }
          `}</style>
          <ArgentinaMap lang={lang} />
        </div>
        <div className="ops-map-photo">
          <Image
            key={photoSrc}
            src={photoSrc}
            alt={photoAlt}
            fill
            sizes="(max-width: 1100px) 100vw, 624px"
            className="ops-map-photo-img"
          />
        </div>
      </div>
    </div>
  )
}
