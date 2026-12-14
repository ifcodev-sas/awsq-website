import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AWSQ_COMPANY } from '@/lib/company';

export function TermsContent() {
  return (
    <div>
      <Navbar />

      <main className="awsq-legal-container">
        <div className="awsq-legal-header">
          <div className="awsq-badge-pill">Marco Legal y Comercial · Ley 1480 de 2011</div>
          <h1 className="awsq-legal-title">Términos y Condiciones de Compra y Uso de Servicios</h1>
          <div className="awsq-legal-updated">
            {AWSQ_COMPANY.legalName} · NIT: {AWSQ_COMPANY.nit} · Última actualización: {AWSQ_COMPANY.updatedDate}
          </div>
        </div>

        <article className="awsq-legal-content">
          <div className="awsq-legal-meta-box">
            <div className="awsq-legal-meta-row">
              <strong>Razón social</strong>
              {AWSQ_COMPANY.legalName}
            </div>
            <div className="awsq-legal-meta-row">
              <strong>NIT / Documento</strong>
              {AWSQ_COMPANY.nit}
            </div>
            <div className="awsq-legal-meta-row">
              <strong>Dirección de notificación</strong>
              {AWSQ_COMPANY.fullAddress}
            </div>
            <div className="awsq-legal-meta-row">
              <strong>Contacto oficial</strong>
              {AWSQ_COMPANY.email} · {AWSQ_COMPANY.phone}
            </div>
          </div>

          <h2>1. Identificación del proveedor</h2>
          <p>
            <strong>{AWSQ_COMPANY.legalName}</strong> es una sociedad comercial legalmente constituida en Colombia, identificada con{' '}
            <strong>NIT {AWSQ_COMPANY.nit}</strong>, con domicilio principal en {AWSQ_COMPANY.domicile}.
          </p>
          <ul>
            <li><strong>Dirección de notificación:</strong> {AWSQ_COMPANY.fullAddress}.</li>
            <li>
              <strong>Correo electrónico:</strong>{' '}
              <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
                {AWSQ_COMPANY.email}
              </a>
            </li>
            <li>
              <strong>Teléfono:</strong>{' '}
              <a href={AWSQ_COMPANY.phoneHref} className="awsq-legal-link">
                {AWSQ_COMPANY.phone}
              </a>
            </li>
            <li>
              <strong>Sitio web:</strong>{' '}
              <a href={AWSQ_COMPANY.websiteUrl} className="awsq-legal-link">
                {AWSQ_COMPANY.domain}
              </a>
            </li>
          </ul>

          <h2>2. Objeto de los servicios</h2>
          <p>
            {AWSQ_COMPANY.legalName} ofrece soluciones tecnológicas y servicios digitales, incluyendo:
          </p>
          <ul>
            <li>Desarrollo, implementación y mantenimiento de software.</li>
            <li>Acceso a plataformas Software as a Service (SaaS).</li>
            <li>Servicios de alojamiento web (hosting).</li>
            <li>Computación en la nube (cloud computing).</li>
            <li>Servidores virtuales, almacenamiento y procesamiento de datos.</li>
            <li>Suscripciones a servicios tecnológicos.</li>
            <li>Consultoría informática y soporte técnico.</li>
          </ul>
          <p>
            Cada producto o servicio estará sujeto a las características, funcionalidades, condiciones técnicas y precios informados en su oferta comercial.
          </p>

          <h2>3. Contratación de servicios</h2>
          <p>
            Los clientes podrán adquirir servicios mediante el sitio web, plataformas digitales, enlaces de pago o propuestas comerciales emitidas por {AWSQ_COMPANY.legalName}.
          </p>
          <p>
            Antes de completar una compra, el cliente tendrá acceso a la descripción del servicio, su precio total, impuestos aplicables, periodicidad del cobro cuando corresponda y condiciones de activación.
          </p>
          <p>
            La contratación se realizará mediante aceptación expresa de la oferta y sus condiciones.
          </p>
          <p>
            Una vez completada la transacción, {AWSQ_COMPANY.brandShort} enviará la confirmación correspondiente y los datos necesarios para acceder al servicio contratado, conforme a los plazos aplicables.
          </p>

          <h2>4. Precios y medios de pago</h2>
          <p>
            Los precios podrán expresarse en pesos colombianos (COP) o dólares estadounidenses (USD), según la oferta y los métodos de pago disponibles.
          </p>
          <p>
            Antes de confirmar la compra se informará el importe total, incluidos los impuestos y cargos aplicables.
          </p>
          <p>
            Los pagos podrán procesarse a través de proveedores autorizados, incluidos <strong>dLocal Go</strong>, <strong>Wompi</strong> y otros métodos que {AWSQ_COMPANY.brandShort} habilite.
          </p>
          <p>
            Si existe conversión de moneda, el importe definitivo y las condiciones de conversión serán los informados al cliente durante el proceso de pago por la entidad correspondiente.
          </p>

          <h2>5. Activación y entrega del servicio</h2>
          <p>
            Los productos comercializados por {AWSQ_COMPANY.brandShort} son principalmente digitales y, por lo tanto, no requieren envío físico.
          </p>
          <p>
            La entrega podrá realizarse mediante activación de una cuenta, acceso a una plataforma, aprovisionamiento de infraestructura tecnológica, entrega de credenciales o habilitación del servicio contratado.
          </p>
          <p>
            El plazo de activación será el informado en la oferta, en el proceso de compra o en la propuesta comercial aceptada por el cliente.
          </p>
          <p>
            Cuando exista una demora o imposibilidad de prestación, {AWSQ_COMPANY.brandShort} informará al cliente las alternativas disponibles y respetará sus derechos legales.
          </p>

          <h2>6. Suscripciones y pagos recurrentes</h2>
          <p>
            Algunos servicios podrán contratarse mediante suscripciones mensuales, anuales o por otros períodos expresamente informados.
          </p>
          <p>
            En las suscripciones con renovación automática, el cliente deberá autorizar previamente esa modalidad y conocer el importe, la frecuencia y las condiciones de cancelación.
          </p>
          <p>
            El cliente podrá solicitar la cancelación de futuras renovaciones enviando un correo electrónico a{' '}
            <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
              {AWSQ_COMPANY.email}
            </a>{' '}
            o utilizando los mecanismos habilitados en la plataforma.
          </p>
          <p>
            La cancelación impedirá nuevos cobros correspondientes a períodos posteriores, sin perjuicio de obligaciones previamente adquiridas y de los derechos legales del cliente.
          </p>

          <h2>7. Responsabilidades del cliente</h2>
          <p>
            El cliente se compromete a utilizar los servicios para fines lícitos, proteger sus credenciales de acceso, proporcionar información verdadera y abstenerse de ejecutar actividades que comprometan la seguridad o funcionamiento de los sistemas.
          </p>
          <p>
            {AWSQ_COMPANY.brandShort} podrá aplicar restricciones justificadas ante usos ilegales, fraudulentos o que afecten gravemente la seguridad, respetando los contratos y la legislación aplicable.
          </p>

          <h2>8. Disponibilidad y soporte técnico</h2>
          <p>
            {AWSQ_COMPANY.brandShort} procurará prestar los servicios conforme a las características de disponibilidad y calidad ofrecidas.
          </p>
          <p>
            Podrán presentarse interrupciones por mantenimiento, actualizaciones, incidentes técnicos o circunstancias ajenas a su control. Cuando corresponda, se informará a los clientes y se adoptarán las medidas razonables para restablecer los servicios.
          </p>
          <p>
            Las garantías de disponibilidad y niveles de servicio (SLA), cuando se ofrezcan, serán los establecidos expresamente en el plan o contrato correspondiente.
          </p>
          <p>
            Las solicitudes de soporte podrán enviarse a{' '}
            <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
              {AWSQ_COMPANY.email}
            </a>
            .
          </p>

          <h2>9. Cancelaciones, retracto y reembolsos</h2>
          <p>
            Las solicitudes de cancelación, devolución, retracto y reembolso serán atendidas según la{' '}
            <Link href="/reembolsos" className="awsq-legal-link">
              Política de Cancelaciones y Reembolsos
            </Link>{' '}
            publicada en este sitio web y la legislación aplicable.
          </p>
          <p>
            Cuando corresponda el derecho de retracto, se aplicarán los plazos y excepciones establecidos en el artículo 47 de la Ley 1480 de 2011.
          </p>
          <p>
            El inicio de la prestación de un servicio con acuerdo del consumidor podrá dar lugar a las excepciones previstas legalmente.
          </p>
          <p>
            Ninguna disposición de estos términos limitará los derechos irrenunciables de los consumidores.
          </p>

          <h2>10. Propiedad intelectual</h2>
          <p>
            El software, los contenidos, diseños, marcas y demás elementos tecnológicos pertenecientes a {AWSQ_COMPANY.brandShort} o a sus respectivos titulares están protegidos por las normas aplicables de propiedad intelectual.
          </p>
          <p>
            La contratación de un servicio no implica transferencia de titularidad sobre el software o la infraestructura utilizada, salvo acuerdo expreso en contrario.
          </p>

          <h2>11. Protección de datos personales</h2>
          <p>
            {AWSQ_COMPANY.brandShort} tratará los datos personales de acuerdo con su{' '}
            <Link href="/privacidad" className="awsq-legal-link">
              Política de Privacidad y Tratamiento de Datos Personales
            </Link>{' '}
            y la normativa colombiana aplicable.
          </p>
          <p>
            Los datos necesarios para procesar pagos podrán comunicarse a los proveedores de servicios de pago utilizados durante la contratación, conforme a las autorizaciones y bases legales correspondientes.
          </p>

          <h2>12. Atención al cliente y reclamaciones</h2>
          <p>
            Los clientes podrán presentar peticiones, quejas, reclamos, solicitudes de soporte o requerimientos comerciales a través del correo{' '}
            <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
              {AWSQ_COMPANY.email}
            </a>{' '}
            o mediante el{' '}
            <Link href="/contacto" className="awsq-legal-link">
              canal de contacto y reclamaciones
            </Link>
            .
          </p>
          <p>
            {AWSQ_COMPANY.brandShort} dará trámite a las solicitudes dentro de los plazos legales correspondientes y facilitará el seguimiento de cada reclamación.
          </p>

          <h2>13. Legislación aplicable</h2>
          <p>
            Estos términos se interpretarán conforme a la legislación colombiana, sin perjuicio de las normas imperativas de protección al consumidor que resulten aplicables.
          </p>

          <h2>14. Modificaciones</h2>
          <p>
            {AWSQ_COMPANY.brandShort} podrá actualizar estos términos por razones legales, técnicas o comerciales. Las modificaciones serán publicadas en el sitio web y no alterarán retroactivamente las condiciones de contratos ya celebrados sin una base legal o contractual válida.
          </p>

          <div className="awsq-legal-signoff">
            <strong>{AWSQ_COMPANY.legalName} — NIT {AWSQ_COMPANY.nit}</strong><br />
            {AWSQ_COMPANY.domicileFull}<br />
            <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
              {AWSQ_COMPANY.email}
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
