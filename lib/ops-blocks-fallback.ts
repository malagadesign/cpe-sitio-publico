import type { OperationsBlock } from '@/lib/content-fetch'

/** Contenido Figma / seed cuando Supabase no tiene bloques (dev local). */
export const OPS_BLOCKS_FALLBACK: OperationsBlock[] = [
  {
    id: 'fb-tordillo',
    slug: 'tordillo',
    orden: 1,
    commodity: 'mixed',
    eyebrow: '01 · Golfo San Jorge · Chubut',
    titulo: 'El Tordillo · La Tapera · Puesto Quiroga',
    lede_es: 'El bloque productivo más grande de la compañía. Opera con el 95% del working interest.',
    lede_en: "The Company's largest producing block, operated with a 95% working interest.",
    card_title_es: 'Producción consolidada',
    card_title_en: 'Consolidated production',
    chips: ['95 % WI', 'Operador', 'Petróleo & Gas'],
    body_es: [
      'Tres concesiones operadas por Crown Point Energía S.A.: El Tordillo, La Tapera y Puesto Quiroga, en la provincia de Chubut, flanco norte de la Cuenca del Golfo San Jorge. Área total de 430 km² netos.',
      'Producción 1Q 2026: 4.164 bbl/d de petróleo y 3.451 Mcf/d de gas natural (4.739 boe/d totales). Cuenta con 264 pozos activos y 88 pozos inyectores. La concesión vence el 14/11/2027 con extensión acordada por 20 años (hasta noviembre de 2047).',
    ],
    body_en: [
      "Three concessions operated by Crown Point Energía S.A. — El Tordillo, La Tapera and Puesto Quiroga — in the Province of Chubut, on the northern flank of the Cuenca del Golfo San Jorge. Total area of 430 km² net.",
      "Q1 2026 production: 4,164 bbl/d of oil and 3,451 Mcf/d of natural gas (4,739 boe/d in total). The block has 264 active wells and 88 injection wells. The concession expires on November 14, 2027, with an agreed 20-year extension (to November 2047).",
    ],
    stats: [
      { label_es: 'Producción petróleo', label_en: 'Oil production', val: '4.164 bbl/d' },
      { label_es: 'Producción gas', label_en: 'Gas production', val: '3.451 Mcf/d' },
      { label_es: 'Producción total', label_en: 'Total production', val: '4.739 boe/d' },
      { label_es: 'Pozos activos', label_en: 'Active wells', val: '264' },
      { label_es: 'Pozos inyectores', label_en: 'Injection wells', val: '88' },
      { label_es: 'Superficie', label_en: 'Area', val: '113.325 acres · 430 km²' },
      { label_es: 'Vencimiento', label_en: 'Expiry', val: 'Nov 2047 (ext.)' },
    ],
    map_stats: [],
    activo: true,
  },
  {
    id: 'fb-piedra',
    slug: 'piedra',
    orden: 2,
    commodity: 'oil',
    eyebrow: '02 · Golfo San Jorge · Santa Cruz',
    titulo: 'Piedra Clavada · Koluel Kaike',
    lede_es:
      'Concesión de explotación operada al 100% en la Cuenca del Golfo San Jorge, provincia de Santa Cruz. Crown Point Energía busca aumentar la producción mediante perforaciones, workovers y optimización de instalaciones.',
    lede_en: "Production concession operated at 100% in the Cuenca del Golfo San Jorge, Province of Santa Cruz. Crown Point Energía seeks to increase production through drilling, workovers and facility optimization.",
    card_title_es: 'Activo de crecimiento',
    card_title_en: 'Growth asset',
    chips: ['100% Operador', 'Petróleo pesado'],
    body_es: [
      'Crown Point Energía tiene una participación operada en la Concesión de Explotación Piedra Clavada Koluel Kaike, que representa un total de 71.660 acres netos en la Cuenca del Golfo San Jorge. La estrategia de Crown Point Energía es aumentar la producción a través de perforaciones y workovers de pozos, y optimización de instalaciones.',
      'Producción 1Q 2026: 2.568 bbl/d de petróleo. El bloque cuenta con 403 pozos productores activos y 143 pozos inyectores.',
    ],
    body_en: [
      "Crown Point Energía holds an operated interest in the Piedra Clavada Koluel Kaike Production Concession, representing a total of 71,660 net acres in the Cuenca del Golfo San Jorge. Crown Point Energía's strategy is to increase production through drilling, well workovers and facility optimization.",
      "Q1 2026 production: 2,568 bbl/d of oil. The block has 403 active producing wells and 143 injection wells.",
    ],
    stats: [
      { label_es: 'Producción petróleo', label_en: 'Oil production', val: '2.568 bbl/d' },
      { label_es: 'Pozos activos', label_en: 'Active wells', val: '403' },
      { label_es: 'Pozos inyectores', label_en: 'Injection wells', val: '143' },
      { label_es: 'Superficie', label_en: 'Area', val: '71.660 acres · 290 km²' },
      { label_es: 'Calidad de crudo', label_en: 'Crude quality', val: '21° API' },
      { label_es: 'Vencimiento', label_en: 'Expiry', val: '2049' },
    ],
    map_stats: [],
    activo: true,
  },
  {
    id: 'fb-chanares',
    slug: 'chanares',
    orden: 3,
    commodity: 'oil',
    eyebrow: '03 · Cuenca Cuyana',
    titulo: 'Chañares Herrados / PPCO',
    lede_es:
      'Dos concesiones productivas contiguas en el centro de Mendoza — Chañares Herrados (petróleo mediano, 31.94° API) y Puesto Pozo Cercado Oriental (crudo liviano, 33.7° API). Crown Point Energía participa con el 50% del working interest en ambas; el operador es Tango Energy Argentina S.A.',
    lede_en: "Two contiguous producing concessions in central Mendoza — Chañares Herrados (medium crude, 31.94° API) and Puesto Pozo Cercado Oriental (light crude, 33.7° API). Crown Point Energía holds a 50% working interest in both; the operator is Tango Energy Argentina S.A.",
    card_title_es: 'Producción consolidada',
    card_title_en: 'Consolidated production',
    chips: ['2 concesiones', '50% WI', 'Petróleo', 'Joint Venture · Tango Energy Argentina'],
    body_es: [
      'Crown Point Energía participa del working interest en este bloque ubicado en la Cuenca Cuyana, provincia de Mendoza. El operador es Tango Energy Argentina S.A. El bloque produce petróleo mediano de 31.94° API con infraestructura conectada al oleoducto Allanito–Luján de Cuyo.',
      'Producción 1Q 2026: 482 bbl/d de petróleo. El programa de workover 2026 contempla la intervención de pozos productores con un objetivo de incremento de producción.',
    ],
    body_en: [
      "Crown Point Energía holds a working interest in this block, located in the Cuenca Cuyana, Province of Mendoza. The operator is Tango Energy Argentina S.A. The block produces 31.94° API medium crude, with infrastructure connected to the Allanito–Luján de Cuyo oil pipeline.",
      "Q1 2026 production: 482 bbl/d of oil. The 2026 workover program provides for interventions on producing wells, with the objective of increasing production.",
    ],
    stats: [
      { label_es: 'Producción petróleo (consolidada)', label_en: 'Oil production (consolidated)', val: '482 bbl/d' },
      { label_es: 'Pozos activos', label_en: 'Active wells', val: '39' },
      { label_es: 'Pozos inyectores', label_en: 'Injection wells', val: '4' },
      { label_es: 'Participación', label_en: 'Interest', val: 'WI 50%' },
      { label_es: 'Operador', label_en: 'Operator', val: 'Tango Energy Argentina S.A.' },
      { label_es: 'Calidad de crudo (consolidada)', label_en: 'Crude quality (consolidated)', val: '32.82° API' },
      { label_es: 'Provincia', label_en: 'Province', val: 'Mendoza' },
    ],
    map_stats: [],
    activo: true,
  },
  {
    id: 'fb-cerro',
    slug: 'cerro',
    orden: 4,
    commodity: 'oil',
    eyebrow: '04 · Cuenca Neuquina',
    titulo: 'Cerro de Los Leones',
    lede_es:
      'Bloque exploratorio de 101.208 acres en el norte de la Cuenca Neuquina, provincia de Mendoza, con potencial convencional y no convencional.',
    lede_en: "A 101,208-acre exploration block in the northern Cuenca Neuquina, Province of Mendoza, with conventional and unconventional potential.",
    card_title_es: 'Estructura del bloque',
    card_title_en: 'Block structure',
    chips: ['100% Operador', 'Exploratorio'],
    body_es: [
      'El permiso CLL fue prorrogado hasta el 18 de mayo de 2027. La estrategia apunta a madurar prospectos convencionales en el flanco norte de Vaca Muerta.',
    ],
    body_en: [
      "The CLL exploration permit has been extended until May 18, 2027. The strategy is to mature conventional prospects on the northern flank of Vaca Muerta.",
    ],
    stats: [
      { label_es: 'Superficie', label_en: 'Area', val: '101.208 acres' },
      { label_es: 'Profundidad objetivo', label_en: 'Target depth', val: '2.800–3.600 m' },
      { label_es: 'Permiso de prórroga', label_en: 'Permit extension', val: 'mayo 2027', val_en: 'May 2027' },
      { label_es: 'Provincia', label_en: 'Province', val: 'Mendoza' },
    ],
    map_stats: [],
    activo: true,
  },
]

// Match the original copy so a subsequent CMS update keeps its own figures.
export function englishBlock(block: OperationsBlock): OperationsBlock {
  const reference = OPS_BLOCKS_FALLBACK.find(row => row.slug === block.slug)
  if (!reference) return block
  const normalize = (text: string) => text.trim().replace(/\s+/g, ' ').replaceAll('crudo mediano', 'petróleo mediano')
  const same = (a: string, b: string) => !!a && !!b && normalize(a) === normalize(b)
  return {
    ...block,
    lede_en: same(block.lede_es, reference.lede_es) ? reference.lede_en : block.lede_en,
    body_en: (block.body_es || []).map((paragraph, i) =>
      same(paragraph, reference.body_es[i]) ? reference.body_en[i] : block.body_en?.[i] || paragraph
    ).concat((block.body_en || []).slice(block.body_es?.length || 0)),
    stats: (block.stats || []).map(stat => {
      const row = reference.stats.find(item => item.label_es === stat.label_es)
      return {
        ...stat,
        label_en: row?.label_en || stat.label_en,
        val_en: (stat.val_en || stat.val)
          .replace(/(\d)\.(?=\d{3}(?:\D|$))/g, '$1,')
          .replace('Nov 2047 (ext.)', 'Nov 2047 (extended)')
          .replace('WI 50%', '50% WI')
          .replace('mayo 2027', 'May 2027'),
      }
    }),
  }
}
