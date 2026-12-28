import LegalPageShell from '@/components/LegalPageShell'
import { getEffectiveLang } from '@/lib/lang'

const esMetadata = {
  title: 'Avisos legales — Crown Point Energy',
  description:
    'Avisos legales, declaraciones prospectivas y glosario de abreviaturas técnicas de Crown Point Energy.',
  alternates: { canonical: 'https://crownpointenergy.com/legal/avisos' },
}

export async function generateMetadata() {
  if (getEffectiveLang('es') === 'es') return esMetadata
  return {
    ...esMetadata,
    title: "Legal Notices — Crown Point Energy",
    description: "Legal notices, forward-looking statements and glossary of technical abbreviations of Crown Point Energy.",
  }
}

const abbrevs = [
  { abbr: '3D', es: 'tres dimensiones', en: "three-dimensional" },
  { abbr: 'bbl', es: 'barril', en: "barrel" },
  { abbr: 'bcf', es: 'mil millones de pies cúbicos', en: "billion cubic feet" },
  { abbr: 'bbl/d', es: 'barriles por día', en: "barrels per day" },
  { abbr: 'boe', es: 'barriles de petróleo equivalente', en: "barrels of oil equivalent" },
  {
    abbr: 'boe/d',
    es: 'barriles de petróleo equivalente por día',
    en: "barrels of oil equivalent per day",
  },
  { abbr: 'bopd', es: 'barriles de petróleo por día', en: "barrels of oil per day" },
  { abbr: 'km', es: 'kilómetros', en: "kilometres" },
  { abbr: 'km² o km2', es: 'kilómetros cuadrados', en: "square kilometres (km² or km2)" },
  { abbr: 'm', es: 'metros', en: "metres" },
  { abbr: 'm³', es: 'metros cúbicos', en: "cubic metres" },
  { abbr: 'm³/d', es: 'metros cúbicos por día', en: "cubic metres per day" },
  { abbr: 'Mcf', es: 'mil pies cúbicos', en: "thousand cubic feet" },
  { abbr: 'Mcf/d', es: 'mil pies cúbicos por día', en: "thousand cubic feet per day" },
  { abbr: 'Mm³/d', es: 'miles de metros cúbicos por día', en: "thousand cubic metres per day" },
  { abbr: 'MMbbl', es: 'millones de barriles', en: "million barrels" },
  { abbr: 'MMboe', es: 'millones de barriles de petróleo equivalente', en: "million barrels of oil equivalent" },
  {
    abbr: 'mmcfgd',
    es: 'millones de pies cúbicos de gas por día',
    en: "million cubic feet of gas per day",
  },
  { abbr: 'NGL / LGN', es: 'líquidos de gas natural', en: "natural gas liquids (NGL)" },
  { abbr: 'Q1', es: 'trimestre finalizado el 31 de marzo', en: "three months ended March 31" },
  { abbr: 'Q2', es: 'trimestre finalizado el 30 de junio', en: "three months ended June 30" },
  {
    abbr: 'Q3',
    es: 'trimestre finalizado el 30 de septiembre',
    en: "three months ended September 30",
  },
  {
    abbr: 'Q4',
    es: 'trimestre finalizado el 31 de diciembre',
    en: "three months ended December 31",
  },
  { abbr: 'TDF', es: 'Tierra del Fuego', en: "Tierra del Fuego" },
  { abbr: 'WI', es: 'participación de trabajo', en: "working interest" },
]

export default async function AvisosPage() {
  const lang = await getEffectiveLang('es')
  return (
    <LegalPageShell
      lang={lang}
      section="avisos"
      titleEs="Avisos legales"
      titleEn="Legal Notices"
      ledeEs="Declaraciones prospectivas, medidas de la industria y abreviaturas técnicas."
      ledeEn="Forward-looking statements, industry measures and technical abbreviations."
    >
      <div className="lang-es" aria-hidden={lang !== 'es'}>
        <h2>Declaraciones prospectivas</h2>
        <p>
          Este sitio contiene información de carácter prospectivo. Esta información se refiere a eventos futuros
          y al desempeño futuro de Crown Point Energy Inc. (&quot;Crown Point&quot;, &quot;nosotros&quot; o &quot;la
          Compañía&quot;). Toda la información y las declaraciones contenidas en este sitio que no sean
          claramente de naturaleza histórica constituyen información prospectiva, y las palabras &quot;puede&quot;,
          &quot;podrá&quot;, &quot;debería&quot;, &quot;podría&quot;, &quot;esperar&quot;, &quot;planear&quot;,
          &quot;pretender&quot;, &quot;anticipar&quot;, &quot;creer&quot;, &quot;estimar&quot;, &quot;proponer&quot;,
          &quot;predecir&quot;, &quot;potencial&quot;, &quot;continuar&quot;, &quot;apuntar&quot;,
          &quot;presupuestar&quot; o la negación de dichos términos u otra terminología similar, en general están
          destinadas a identificar información prospectiva. Dicha información representa nuestras proyecciones
          internas, estimaciones, expectativas, creencias, planes, objetivos, supuestos, intenciones o declaraciones
          sobre eventos o resultados futuros. Esta información implica riesgos, incertidumbres y otros factores
          conocidos y desconocidos que pueden hacer que los resultados o eventos reales difieran materialmente de
          los anticipados en dicha información prospectiva. Además, este sitio puede contener información
          prospectiva atribuida a fuentes de la industria de terceros. Crown Point considera que las expectativas
          reflejadas en esta información prospectiva son razonables; sin embargo, no se debe depositar una confianza
          excesiva en esta información prospectiva, ya que no puede garantizarse que los planes, intenciones o
          expectativas en los que se basan ocurrirán.
        </p>
        <p>
          Este sitio contiene declaraciones prospectivas conforme a las leyes de valores aplicables, incluyendo,
          entre otras: nuestra creencia de que Crown Point cuenta con una cartera de activos con potencial al alza
          en producción, desarrollo y exploración; de que nuestros activos de exploración ofrecen potencial al alza
          adicional; la posición y disposición de Crown Point para adquirir activos adicionales; y otras
          declaraciones con respecto a actividades operativas, comerciales y otras actividades esperadas. Tales
          declaraciones se consideran información prospectiva en la medida en que implican la evaluación, basada en
          ciertas estimaciones y supuestos, de que los recursos y reservas descritos pueden producirse
          económicamente en el futuro.
        </p>
        <p>
          Con respecto a la información prospectiva contenida en este sitio, Crown Point ha formulado supuestos
          sobre, entre otras cosas: los precios vigentes de los commodities y los tipos de cambio (incluidos los
          vigentes en Argentina); los precios futuros de petróleo, gas natural y LGN; las tasas de regalías y leyes
          impositivas aplicables; las tasas futuras de producción de pozos y los volúmenes de recursos y reservas; el
          momento de obtención de aprobaciones regulatorias; el desempeño de los pozos existentes; el éxito obtenido
          en la perforación de nuevos pozos (incluidos pozos exploratorios); la capacidad del operador para operar el
          campo de manera segura, eficiente y efectiva; la suficiencia de los gastos de capital presupuestados; la
          consistencia de las leyes y regulaciones relativas a la industria del petróleo y el gas; la expectativa de
          que los programas de precios e incentivos actuales continuarán vigentes; el impacto del aumento de la
          competencia, los costos y la disponibilidad de mano de obra y servicios; la estabilidad general del
          entorno económico y político en el que opera Crown Point; y la capacidad de Crown Point de obtener
          financiamiento en condiciones aceptables cuando sea necesario.
        </p>
        <p>
          Dado que la información prospectiva aborda eventos y condiciones futuros, por su propia naturaleza conlleva
          riesgos e incertidumbres inherentes. Los resultados reales podrían diferir materialmente de los
          actualmente anticipados debido a varios factores y riesgos. Estos riesgos incluyen, sin limitación:
          riesgos asociados con la exploración, el desarrollo, la explotación, la producción, la comercialización y
          el transporte de petróleo y gas; riesgos de que los objetivos de exploración actuales resulten en pozos no
          exitosos; riesgos de que, aunque la perforación exploratoria resulte en pozos exitosos, cualquier
          producción no sea económica; pérdida de mercados; volatilidad de los precios de los commodities; riesgos
          ambientales; imposibilidad de obtener equipos de perforación u otros servicios; costos de gasto de
          capital; disminución inesperada de la producción en pozos; retrasos por conflictos laborales; retrasos por
          incapacidad de obtener aprobaciones regulatorias; riesgos de expropiación; impacto de las condiciones
          económicas generales en Canadá, Argentina, los Estados Unidos y en el exterior; cambios en las leyes y
          regulaciones; aumento de la competencia; falta de disponibilidad de personal calificado; fluctuaciones en
          los tipos de cambio o las tasas de interés; y volatilidad del mercado de valores. Se advierte a los
          lectores que la lista anterior no es exhaustiva.
        </p>
        <p>
          Las declaraciones prospectivas contenidas en este sitio se realizan a la fecha del mismo y Crown Point
          no asume ninguna obligación de actualizar públicamente ni de revisar ninguna de las declaraciones
          prospectivas incluidas, ya sea como resultado de nueva información, eventos futuros o de cualquier otro
          modo, excepto según lo que pueda requerir la legislación de valores aplicable.
        </p>
        <p>
          La administración de Crown Point ha incluido el resumen anterior de supuestos y riesgos relacionados con la
          información prospectiva a fin de brindar a los inversores una perspectiva más completa sobre las
          operaciones futuras de la Compañía. Se advierte a los lectores que esta información puede no ser
          apropiada para otros fines. Los resultados reales de Crown Point podrían diferir materialmente de los
          expresados en, o implícitos por, estas declaraciones prospectivas. La información adicional está incluida
          en los informes archivados en los organismos de regulación canadienses de valores, accesibles a través del
          sitio web de SEDAR+ (
          <a href="https://www.sedarplus.ca" target="_blank" rel="noreferrer">
            www.sedarplus.ca
          </a>
          ) o el sitio web de Crown Point (
          <a href="https://www.crownpointenergy.com">www.crownpointenergy.com</a>).
        </p>

        <h2>Barriles de petróleo equivalente</h2>
        <p>
          Los barriles de petróleo equivalente (&quot;boe&quot;) pueden ser un concepto engañoso, particularmente si
          se utilizan en forma aislada. Un factor de conversión de 6 mil pies cúbicos (&quot;Mcf&quot;) por barril
          (&quot;bbl&quot;) se basa en un método de conversión de equivalencia energética aplicable principalmente en
          el punto de combustión y no representa una equivalencia de valor en la cabeza del pozo. Además, dado que la
          relación de valor basada en el precio actual del petróleo crudo en Argentina en comparación con el precio
          actual del gas natural en Argentina es significativamente diferente a la equivalencia energética de 6:1,
          utilizar una conversión en base 6:1 puede ser engañoso como indicación de valor.
        </p>

        <h2>Medidas no-NIIF</h2>
        <p>
          Las medidas no-NIIF no tienen ningún significado estandarizado prescrito por las Normas Internacionales de
          Información Financiera (&quot;NIIF&quot;) y pueden no ser comparables con el cálculo de medidas similares
          utilizadas por otras entidades. Las medidas no-NIIF no deben considerarse alternativas a las medidas
          determinadas de acuerdo con las NIIF, ni más significativas que estas, como indicadores del desempeño de
          Crown Point. Este sitio contiene los términos &quot;EBITDA&quot; (calculado como las ganancias antes de
          intereses, impuestos, depreciación y amortización) y &quot;margen operativo neto&quot; (calculado por unidad
          como los ingresos de petróleo, gas natural y LGN menos impuesto a la exportación, regalías y costos
          operativos), que no deben considerarse alternativas a la utilidad neta según lo determinado por las NIIF
          como indicadores del desempeño. La dirección considera que estas medidas son una herramienta
          suplementaria útil para evaluar la rentabilidad de la Compañía en relación con los precios de los
          commodities. Sin embargo, se advierte a los lectores que no deben interpretarse como una alternativa a la
          utilidad neta determinada conforme a las NIIF. El método de cálculo de la Compañía puede diferir del
          utilizado por otras compañías.
        </p>

        <h2>Medidas de petróleo y gas</h2>
        <p>
          Este sitio también contiene otros parámetros y términos de la industria, incluido el &quot;margen
          operativo neto&quot;, que es una medida no-NIIF. El margen operativo neto se calcula por unidad como los
          ingresos de petróleo, gas natural y LGN menos impuesto a la exportación, regalías y costos operativos. La
          dirección considera que esta medida es una herramienta suplementaria útil para evaluar la rentabilidad de
          Crown Point en relación con los precios de los commodities. Sin embargo, se advierte que no debe
          interpretarse como una alternativa a la utilidad neta determinada conforme a las NIIF como medida de
          desempeño. El método de cálculo puede diferir del de otras compañías y, en consecuencia, puede no ser
          comparable con medidas similares utilizadas por otras compañías.
        </p>
        <p>
          Las estimaciones del valor presente neto de los ingresos netos futuros provenientes de nuestras reservas no
          representan el valor justo de mercado de nuestras reservas.
        </p>

        <h2>Abreviaturas</h2>
        <p>Las siguientes abreviaturas que pueden utilizarse en este sitio tienen los significados que se indican a continuación:</p>
        <table className="legal-abbrev">
          <thead>
            <tr>
              <th>Abreviatura</th>
              <th>Significado</th>
            </tr>
          </thead>
          <tbody>
            {abbrevs.map(a => (
              <tr key={a.abbr}>
                <td>{a.abbr}</td>
                <td>{a.es}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lang-en" aria-hidden={lang !== 'en'}>
        <h2>Forward-looking statements</h2>
        <p>This website contains forward-looking information. This information relates to future events and the future performance of Crown Point Energy Inc. ("Crown Point", "we" or "the Company"). All information and statements contained on this website that are not clearly historical in nature constitute forward-looking information, and the words "may", "will", "should", "could", "expect", "plan", "intend", "anticipate", "believe", "estimate", "propose", "predict", "potential", "continue", "aim", "budget" or the negative of these terms or other similar terminology are generally intended to identify forward-looking information. Such information represents our internal projections, estimates, expectations, beliefs, plans, objectives, assumptions, intentions or statements about future events or results. This information involves known and unknown risks, uncertainties and other factors that may cause actual results or events to differ materially from those anticipated in such forward-looking information. In addition, this website may contain forward-looking information attributed to third-party industry sources. Crown Point believes that the expectations reflected in this forward-looking information are reasonable; however, undue reliance should not be placed on this forward-looking information, as there can be no assurance that the plans, intentions or expectations on which it is based will occur.</p>
        <p>This website contains forward-looking statements within the meaning of applicable securities laws, including, among others: our belief that Crown Point holds a portfolio of assets with upside potential in production, development and exploration; that our exploration assets offer additional upside potential; Crown Point's position and willingness to acquire additional assets; and other statements regarding anticipated operational, commercial and other activities. Statements relating to reserves and resources are deemed to be forward-looking information, as they involve the implied assessment, based on certain estimates and assumptions, that the reserves and resources described can be profitably produced in the future.</p>
        <p>With respect to the forward-looking information contained on this website, Crown Point has made assumptions regarding, among other things: prevailing commodity prices and exchange rates (including those prevailing in Argentina); future oil, natural gas and NGL prices; applicable royalty rates and tax laws; future well production rates and resource and reserve volumes; the timing of receipt of regulatory approvals; the performance of existing wells; the success obtained in drilling new wells (including exploration wells); the operator's ability to operate the field in a safe, efficient and effective manner; the sufficiency of budgeted capital expenditures; the consistency of laws and regulations relating to the oil and gas industry; the expectation that current pricing and incentive programs will remain in effect; the impact of increasing competition, and the cost and availability of labour and services; the general stability of the economic and political environment in which Crown Point operates; and Crown Point's ability to obtain financing on acceptable terms when required.</p>
        <p>Because forward-looking information addresses future events and conditions, by its very nature it involves inherent risks and uncertainties. Actual results could differ materially from those currently anticipated due to a number of factors and risks. These risks include, without limitation: risks associated with oil and gas exploration, development, extraction, production, marketing and transportation; the risk that current exploration targets result in unsuccessful wells; the risk that, even if exploration drilling results in successful wells, any production may not be economic; loss of markets; volatility of commodity prices; environmental risks; inability to obtain drilling rigs or other services; capital expenditure costs; unexpected declines in well production; delays resulting from labour disputes; delays resulting from the inability to obtain regulatory approvals; expropriation risks; the impact of general economic conditions in Canada, Argentina, the United States and abroad; changes in laws and regulations; increased competition; lack of availability of qualified personnel; fluctuations in foreign exchange or interest rates; and stock market volatility. Readers are cautioned that the foregoing list is not exhaustive.</p>
        <p>The forward-looking statements contained on this website are made as of the date hereof, and Crown Point undertakes no obligation to publicly update or revise any of the forward-looking statements included herein, whether as a result of new information, future events or otherwise, except as may be required by applicable securities laws.</p>
        <p>Crown Point's management has included the above summary of assumptions and risks related to forward-looking information in order to provide investors with a more complete perspective on the Company's future operations. Readers are cautioned that this information may not be appropriate for other purposes. Crown Point's actual results could differ materially from those expressed in, or implied by, these forward-looking statements. Additional information is contained in the reports filed with Canadian securities regulatory authorities, accessible through the SEDAR+ website (<a href="https://www.sedarplus.ca" target="_blank" rel="noreferrer">www.sedarplus.ca</a>) or Crown Point's website (<a href="https://www.crownpointenergy.com" target="_blank" rel="noreferrer">www.crownpointenergy.com</a>).</p>
        <h2>Barrels of oil equivalent</h2>
        <p>Barrels of oil equivalent ("boe") may be misleading, particularly if used in isolation. A boe conversion ratio of 6 thousand cubic feet ("Mcf") per barrel ("bbl") is based on an energy equivalency conversion method primarily applicable at the burner tip and does not represent a value equivalency at the wellhead. In addition, given that the value ratio based on the current price of crude oil in Argentina compared to the current price of natural gas in Argentina is significantly different from the 6:1 energy equivalency, utilizing a conversion on a 6:1 basis may be misleading as an indication of value.</p>
        <h2>Non-IFRS measures</h2>
        <p>Non-IFRS measures do not have any standardized meaning prescribed by International Financial Reporting Standards ("IFRS") and may not be comparable to similar measures used by other entities. Non-IFRS measures should not be considered alternatives to, or more meaningful than, measures determined in accordance with IFRS as indicators of Crown Point's performance. This website contains the terms "EBITDA" (calculated as earnings before interest, taxes, depreciation and amortization) and "operating netback" (calculated on a per-unit basis as oil, natural gas and NGL revenue less export tax, royalties and operating costs), which should not be considered alternatives to net income as determined in accordance with IFRS as indicators of performance. Management considers these measures to be useful supplemental tools for assessing the Company's profitability relative to commodity prices. However, readers are cautioned that they should not be construed as an alternative to net income determined in accordance with IFRS. The Company's method of calculation may differ from that used by other companies.</p>
        <h2>Oil and gas measures</h2>
        <p>This website also contains other industry metrics and terms, including "operating netback", which is a non-IFRS measure. Operating netback is calculated on a per-unit basis as oil, natural gas and NGL revenue less export tax, royalties and operating costs. Management considers this measure to be a useful supplemental tool for assessing Crown Point's profitability relative to commodity prices. However, readers are cautioned that it should not be construed as an alternative to net income determined in accordance with IFRS as a measure of performance. The method of calculation may differ from that of other companies and, accordingly, may not be comparable to similar measures used by other companies.</p>
        <p>Estimates of the net present value of future net revenue attributable to our reserves do not represent the fair market value of our reserves.</p>
        <h2>Abbreviations</h2>
        <p>The following abbreviations that may be used on this website have the meanings set out below:</p>
        <table className="legal-abbrev">
          <thead>
            <tr>
              <th>Abbreviation</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            {abbrevs.map(a => (
              <tr key={a.abbr}>
                <td>{a.abbr.replace(' o ', ' or ')}</td>
                <td>{a.en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </LegalPageShell>
  )
}
