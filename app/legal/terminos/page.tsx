import LegalPageShell from '@/components/LegalPageShell'
import { getEffectiveLang } from '@/lib/lang'

const esMetadata = {
  title: 'Términos y condiciones — Crown Point Energy',
  description: 'Términos y condiciones de uso del sitio de Crown Point Energy.',
  alternates: { canonical: 'https://crownpointenergy.com/legal/terminos' },
}

export async function generateMetadata() {
  if (getEffectiveLang('es') === 'es') return esMetadata
  return {
    ...esMetadata,
    title: "Terms and Conditions — Crown Point Energy",
    description: "Terms and conditions of use of the Crown Point Energy website.",
  }
}

export default async function TerminosPage() {
  const lang = await getEffectiveLang('es')
  return (
    <LegalPageShell
      lang={lang}
      section="terminos"
      titleEs="Términos y condiciones"
      titleEn="Terms and Conditions"
      ledeEs="Condiciones de uso del sitio web de Crown Point Energía S.A."
      ledeEn="Conditions of use of the Crown Point Energía S.A. website."
    >
      <div className="lang-es" aria-hidden={lang !== 'es'}>
        <h2>Información general</h2>
        <p>
          Este sitio web es propiedad de Crown Point Energía S.A. (en adelante &quot;la Compañía&quot;). El acceso y uso del
          sitio implica la aceptación de los presentes términos.
        </p>

        <h2>Declaraciones prospectivas (forward-looking)</h2>
        <p>
          Este sitio puede contener declaraciones y estimaciones sobre resultados futuros. Dichas declaraciones
          implican riesgos e incertidumbres conocidos y desconocidos. Los resultados reales pueden diferir
          materialmente de los proyectados. La Compañía no asume ninguna obligación de actualizar estas
          declaraciones públicamente, salvo lo exigido por la legislación aplicable.
        </p>

        <h2>TSXV</h2>
        <p>
          Ni la TSX Venture Exchange ni su Proveedor de Servicios de Regulación (conforme a ese término se define
          en las políticas de TSX Venture Exchange) aceptan responsabilidad por la idoneidad o exactitud del
          contenido de este sitio.
        </p>

        <h2>CNV</h2>
        <p>
          Crown Point Energía S.A. se encuentra inscripta en el Registro de Emisoras de la Comisión Nacional de
          Valores de la República Argentina. Los documentos e información financiera presentados ante la CNV se
          encuentran disponibles en el sitio oficial de la CNV.
        </p>

        <h2>Propiedad intelectual</h2>
        <p>
          Todos los contenidos de este sitio (textos, imágenes, marcas, logotipos) son propiedad de la Compañía o
          de terceros que han autorizado su uso. Queda prohibida su reproducción parcial o total sin autorización
          expresa.
        </p>

        <h2>Jurisdicción</h2>
        <p>
          Estos términos se rigen por las leyes de la República Argentina. Cualquier controversia se someterá a la
          jurisdicción de los tribunales ordinarios de la Ciudad Autónoma de Buenos Aires.
        </p>
      </div>

      <div className="lang-en" aria-hidden={lang !== 'en'}>
        <h2>General information</h2>
        <p>This website is owned by Crown Point Energía S.A. (hereinafter, "the Company"). Access to and use of this website constitute acceptance of these terms.</p>
        <h2>Forward-looking statements</h2>
        <p>This website may contain statements and estimates regarding future results. Such statements involve known and unknown risks and uncertainties. Actual results may differ materially from those projected. The Company assumes no obligation to publicly update these statements, except as required by applicable law.</p>
        <h2>TSXV</h2>
        <p>Neither the TSX Venture Exchange nor its Regulation Services Provider (as that term is defined in the policies of the TSX Venture Exchange) accepts responsibility for the adequacy or accuracy of the content of this website.</p>
        <h2>CNV</h2>
        <p>Crown Point Energía S.A. is registered in the Registry of Issuers of the National Securities Commission (Comisión Nacional de Valores, CNV) of the Argentine Republic. Documents and financial information filed with the CNV are available on the CNV's official website.</p>
        <h2>Intellectual property</h2>
        <p>All content on this website (text, images, trademarks, logos) is the property of the Company or of third parties that have authorized its use. Reproduction in whole or in part without express authorization is prohibited.</p>
        <h2>Jurisdiction</h2>
        <p>These terms are governed by the laws of the Argentine Republic. Any dispute shall be submitted to the jurisdiction of the ordinary courts of the Autonomous City of Buenos Aires.</p>
      </div>
    </LegalPageShell>
  )
}
