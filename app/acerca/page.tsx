import Image from 'next/image'
import { getCmsState } from '@/lib/cms'
import SomosTimeline from '@/components/SomosTimeline'
import { getEffectiveLang } from '@/lib/lang'

export const revalidate = 60

const esMetadata = {
  title: 'Somos | Crown Point Energy',
  description: 'Quiénes somos, misión, visión, principios e historia de Crown Point Energía S.A.',
  alternates: { canonical: 'https://crownpointenergy.com/acerca' },
}

export async function generateMetadata() {
  if (getEffectiveLang((await getCmsState()).lang) === 'es') return esMetadata
  return {
    ...esMetadata,
    title: "About Us | Crown Point Energy",
    description: "Who we are, mission, vision, principles and history of Crown Point Energía S.A.",
  }
}

const TIMELINE = [
  { year: '2005', width: 183, es: 'Creación de Crown Point Energía', en: "Incorporation of Crown Point Energía" },
  { year: '2010', width: 168, es: 'Adquisición de Antrim Energy Ltd.', en: "Acquisition of Antrim Energy Ltd." },
  { year: '2014–15', width: 291, es: 'Ingreso de Liminar Energía S.A. como accionista mayoritario en Crown Point Energy Inc.', en: "Liminar Energía S.A. becomes the majority shareholder of Crown Point Energy Inc." },
  { year: '2014–17', width: 312, es: 'Puesta en valor: evaluación, cambio de management, reducción de costos y nuevo modelo de negocio', en: "Turnaround: asset evaluation, management change, cost reduction and a new business model" },
  { year: '2017–19', width: 300, es: 'Incremento al 34,74% de la participación en la UTE RCLV — Provincia de Tierra del Fuego', en: "Working interest in the RCLV Joint Venture (UTE) increased to 34.74% — Province of Tierra del Fuego" },
  { year: '2021', width: 300, es: 'Adquisición del 50% de participación en la UTE Chañares Herrados — Provincia de Mendoza', en: "Acquisition of a 50% working interest in the Chañares Herrados Joint Venture (UTE) — Province of Mendoza" },
  { year: '2021', width: 185, es: 'Ingreso al régimen de oferta pública CNV', en: "Admission to the CNV public offering regime" },
  { year: '2022', width: 300, es: 'Adquisición del 50% de participación en Puesto Pozo Cercado Oriental — Provincia de Mendoza', en: "Acquisition of a 50% working interest in Puesto Pozo Cercado Oriental — Province of Mendoza" },
  { year: '2024', width: 300, es: 'Adquisición del 100% de Piedra Clavada y Koluel Kaike — Provincia de Santa Cruz', en: "Acquisition of 100% of Piedra Clavada and Koluel Kaike — Province of Santa Cruz" },
  { year: '2025', width: 300, es: 'Adquisición del 95% de El Tordillo, La Tapera y Puesto Quiroga — Provincia de Chubut', en: "Acquisition of 95% of El Tordillo, La Tapera and Puesto Quiroga — Province of Chubut" },
]

export default async function AcercaPage() {
  const s = await getCmsState()

  const lang = await getEffectiveLang(s.lang as 'es' | 'en')
  const heroImg = s.fields['hero.acerca.img'] || '/somos/hero.webp'

  return (
    <div className="somos-page">
      <section className="hero somos-hero" data-cpe-section="hero">
        <div className="somos-hero-media">
          <Image
            src={heroImg}
            alt={lang === 'es' ? 'Operaciones de Crown Point Energía en campo argentino' : 'Crown Point Energía operations in the Argentine oilfield'}
            fill
            priority
            className="somos-hero-img"
            sizes="100vw"
          />
          <div className="somos-hero-veil" />
        </div>
        <div className="container somos-hero-content">
          <p className="somos-hero-eyebrow">
            <span className="lang-es" aria-hidden={lang !== 'es'}>Conocenos</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>Get to know us</span>
          </p>
          <h1 className="somos-hero-title">
            <span className="lang-es" aria-hidden={lang !== 'es'}>Potenciamos lo que hace crecer al país</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>We power what makes the country grow</span>
          </h1>
          <p className="somos-hero-lede">
            <span className="lang-es" aria-hidden={lang !== 'es'}>
              Contribuimos con la actividad regional, generando empleo e impulsando la economía nacional.
            </span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>
              Contributing to regional economic activity, creating jobs and driving the national economy.
            </span>
          </p>
        </div>
      </section>

      <section className="somos-block" id="nosotros" data-cpe-section="nosotros">
        <div className="container">
          <div className="somos-split">
            <div>
              <h2 className="somos-title">
                <span className="lang-es" aria-hidden={lang !== 'es'}>Quiénes somos</span>
                <span className="lang-en" aria-hidden={lang !== 'en'}>Who we are</span>
              </h2>
              <div className="somos-copy">
                <p className="lang-es" aria-hidden={lang !== 'es'}>
                  Somos Crown Point Energía, una empresa argentina con más de 20 años de trayectoria dedicada a la exploración y producción de petróleo y gas en yacimientos convencionales maduros.
                </p>
                <p className="lang-es" aria-hidden={lang !== 'es'}>
                  A través de la inversión y la incorporación de nuevas tecnologías, extendemos su vida útil y recuperamos volúmenes que todavía tienen un gran potencial. Así, contribuimos a sostener la actividad regional, generar empleo e impulsar la economía nacional.
                </p>
                <p className="lang-es" aria-hidden={lang !== 'es'}>
                  Actualmente, operamos en Mendoza, Chubut y Santa Cruz, con foco en incrementar y sostener nuestros niveles de producción a través de nuevas perforaciones, workovers, optimización de instalaciones y mejoras operativas.
                </p>
                <p className="lang-es" aria-hidden={lang !== 'es'}>
                  Formamos parte del Grupo ST, un grupo inversor multisectorial, con presencia en sectores estratégicos como energía, finanzas, seguros, industria automotriz, ganadería y tecnología.
                </p>
                <p className="lang-es" aria-hidden={lang !== 'es'}>
                  Compartimos una visión de largo plazo orientada a maximizar el potencial de cada activo, impulsando una gestión más eficiente y el desarrollo productivo de la Argentina.
                </p>
                <p className="lang-en" aria-hidden={lang !== 'en'}>
                  We are Crown Point Energía, an Argentine company with more than 20 years of experience in the exploration and production of oil and gas from mature conventional fields.
                </p>
                <p className="lang-en" aria-hidden={lang !== 'en'}>
                  Through investment and the deployment of new technologies, the Company extends the productive life of these fields and recovers volumes that still hold significant potential, helping to sustain regional activity, create jobs and drive the national economy.
                </p>
                <p className="lang-en" aria-hidden={lang !== 'en'}>
                  Today, operations span the provinces of Mendoza, Chubut and Santa Cruz, with a focus on increasing and sustaining production levels through new drilling, workovers, facility optimization and operational improvements.
                </p>
                <p className="lang-en" aria-hidden={lang !== 'en'}>
                  Crown Point Energía is part of Grupo ST, a multi-sector investment group with a presence in strategic sectors such as energy, finance, insurance, the automotive industry, livestock and technology.
                </p>
                <p className="lang-en" aria-hidden={lang !== 'en'}>
                  We share a long-term vision aimed at maximizing the potential of each asset, driving more efficient management and the productive development of Argentina.
                </p>
              </div>
            </div>
            <div className="somos-circle">
              <Image
                src="/somos/quienes-circle.webp"
                alt={lang === 'es' ? 'Instalaciones y producción de Crown Point Energía' : 'Crown Point Energía facilities and production'}
                fill
                sizes="(max-width: 960px) 90vw, 520px"
                className="somos-circle-img somos-circle-img--quienes"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="somos-block somos-block--alt" id="mision" data-cpe-section="mision">
        <div className="container">
          <div className="somos-split somos-split--reverse">
            <div className="somos-mvp">
              <div className="somos-mvp-item">
                <h3 className="somos-mvp-label">
                  <span className="lang-es" aria-hidden={lang !== 'es'}>Misión</span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>Mission</span>
                </h3>
                <p>
                  <span className="lang-es" aria-hidden={lang !== 'es'}>
                    Explorar, desarrollar y producir petróleo y gas de manera eficiente, maximizando el potencial de nuestros activos mediante inversión, tecnología y excelencia operativa, generando valor sostenible que acelere el pulso productivo de la Argentina.
                  </span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>
                    To explore, develop and produce oil and gas efficiently, maximizing the potential of our assets through investment, technology and operational excellence, and generating sustainable value that accelerates Argentina's productive momentum.
                  </span>
                </p>
              </div>
              <div className="somos-mvp-item">
                <h3 className="somos-mvp-label">
                  <span className="lang-es" aria-hidden={lang !== 'es'}>Visión</span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>Vision</span>
                </h3>
                <p>
                  <span className="lang-es" aria-hidden={lang !== 'es'}>
                    Potenciar el valor de los yacimientos argentinos para que produzcan más, mejor y por más tiempo.
                  </span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>
                    To enhance the value of Argentine oil and gas fields so that they produce more, better and for longer.
                  </span>
                </p>
              </div>
              <div className="somos-mvp-item">
                <h3 className="somos-mvp-label">
                  <span className="lang-es" aria-hidden={lang !== 'es'}>Principios</span>
                  <span className="lang-en" aria-hidden={lang !== 'en'}>Principles</span>
                </h3>
                <ul>
                  <li><span className="lang-es" aria-hidden={lang !== 'es'}>Ética e integridad</span><span className="lang-en" aria-hidden={lang !== 'en'}>Ethics and integrity</span></li>
                  <li><span className="lang-es" aria-hidden={lang !== 'es'}>Profesionalismo y responsabilidad</span><span className="lang-en" aria-hidden={lang !== 'en'}>Professionalism and accountability</span></li>
                  <li><span className="lang-es" aria-hidden={lang !== 'es'}>Transparencia y acceso a la información</span><span className="lang-en" aria-hidden={lang !== 'en'}>Transparency and access to information</span></li>
                  <li><span className="lang-es" aria-hidden={lang !== 'es'}>Respeto por el medioambiente</span><span className="lang-en" aria-hidden={lang !== 'en'}>Respect for the environment</span></li>
                </ul>
              </div>
            </div>
            <div className="somos-circle">
              <Image
                src="/somos/workers-circle.webp"
                alt={lang === 'es' ? 'Equipo de Crown Point Energía en yacimiento' : 'Crown Point Energía team at the field'}
                fill
                sizes="(max-width: 960px) 90vw, 520px"
                className="somos-circle-img somos-circle-img--workers"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="somos-history" id="evolucion" data-cpe-section="evolucion">
        <div className="container">
          <p className="somos-history-eyebrow">
            <span className="lang-es" aria-hidden={lang !== 'es'}>Historia</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>History</span>
          </p>
          <h2 className="somos-history-title">
            <span className="lang-es" aria-hidden={lang !== 'es'}>Evolución de la Compañía</span>
            <span className="lang-en" aria-hidden={lang !== 'en'}>The Company's Evolution</span>
          </h2>
          <SomosTimeline items={TIMELINE} lang={lang} />
        </div>
      </section>
    </div>
  )
}
