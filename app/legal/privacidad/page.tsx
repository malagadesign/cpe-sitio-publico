import LegalPageShell from '@/components/LegalPageShell'
import { getEffectiveLang } from '@/lib/lang'

const esMetadata = {
  title: 'Privacidad y cookies — Crown Point Energy',
  description: 'Cómo Crown Point Energy trata datos personales y cookies en su sitio web.',
  alternates: { canonical: 'https://crownpointenergy.com/legal/privacidad' },
}

export async function generateMetadata() {
  if (getEffectiveLang('es') === 'es') return esMetadata
  return {
    ...esMetadata,
    title: "Privacy and Cookies — Crown Point Energy",
    description: "How Crown Point Energy handles personal data and cookies on its website.",
  }
}

export default async function PrivacidadPage() {
  const lang = await getEffectiveLang('es')
  return (
    <LegalPageShell
      lang={lang}
      section="privacidad"
      titleEs="Privacidad y cookies"
      titleEn="Privacy and Cookies"
      ledeEs="Cómo tratamos los datos personales y el uso de cookies en este sitio."
      ledeEn="How we process personal data and use cookies on this website."
    >
      <div className="lang-es" aria-hidden={lang !== 'es'}>
        <h2>Datos personales</h2>
        <p>
          Crown Point Energía S.A. recopila únicamente los datos personales que usted provee voluntariamente a
          través del formulario de contacto (nombre, apellido, email, teléfono, mensaje y, cuando corresponda,
          datos comerciales). Estos datos se usan exclusivamente para responder su consulta y no se comparten con
          terceros sin su consentimiento.
        </p>

        <h2>Cookies</h2>
        <p>
          Este sitio utiliza cookies propias para recordar sus preferencias de idioma y aceptación de cookies, y
          cookies de análisis (Google Analytics) para medir el uso del sitio de forma anónima. No utilizamos
          cookies publicitarias ni de seguimiento con fines comerciales.
        </p>
        <p>
          Puede desactivar las cookies de análisis configurando su navegador. Las cookies funcionales son
          necesarias para el correcto funcionamiento del sitio.
        </p>

        <h2>Retención de datos</h2>
        <p>
          Los datos del formulario de contacto se conservan por un máximo de 24 meses. Puede solicitar su
          rectificación o eliminación escribiendo a{' '}
          <a href="mailto:info@crownpointenergy.com">info@crownpointenergy.com</a>.
        </p>

        <h2>Ley aplicable</h2>
        <p>
          Esta política se rige por la Ley 25.326 de Protección de Datos Personales de la República Argentina y
          sus normas reglamentarias.
        </p>
      </div>

      <div className="lang-en" aria-hidden={lang !== 'en'}>
        <h2>Personal data</h2>
        <p>Crown Point Energía S.A. collects only the personal data you voluntarily provide through the contact form (first name, last name, email, phone number, message and, where applicable, business details). This data is used solely to respond to your inquiry and is not shared with third parties without your consent.</p>
        <h2>Cookies</h2>
        <p>This website uses first-party cookies to remember your language and cookie-consent preferences, and analytics cookies (Google Analytics) to measure website usage anonymously. We do not use advertising or tracking cookies for commercial purposes.</p>
        <p>You may disable analytics cookies through your browser settings. Functional cookies are necessary for the website to operate properly.</p>
        <h2>Data retention</h2>
        <p>Contact form data is retained for a maximum of 24 months. You may request its rectification or deletion by writing to <a href="mailto:info@crownpointenergy.com">info@crownpointenergy.com</a>.</p>
        <h2>Applicable law</h2>
        <p>This policy is governed by Argentine Personal Data Protection Law No. 25,326 and its implementing regulations.</p>
      </div>
    </LegalPageShell>
  )
}
