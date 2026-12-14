import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AWSQ_COMPANY } from '@/lib/company';

export function RefundsContent() {
  return (
    <div>
      <Navbar />

      <main className="awsq-legal-container">
        <div className="awsq-legal-header">
          <div className="awsq-badge-pill">Protección al Consumidor · Ley 1480 de 2011</div>
          <h1 className="awsq-legal-title">Política de Cancelaciones, Reembolsos y Entrega Digital</h1>
          <div className="awsq-legal-updated">
            {AWSQ_COMPANY.legalName} — NIT {AWSQ_COMPANY.nit} · Última actualización: {AWSQ_COMPANY.updatedDate}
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
              <strong>Domicilio y dirección</strong>
              {AWSQ_COMPANY.fullAddress}
            </div>
            <div className="awsq-legal-meta-row">
              <strong>Canal de reembolsos y PQR</strong>
              {AWSQ_COMPANY.email} · {AWSQ_COMPANY.phone}
            </div>
          </div>

          <h2>1. Alcance</h2>
          <p>
            Esta política aplica a los servicios digitales comercializados por <strong>{AWSQ_COMPANY.legalName}</strong>, incluyendo software, SaaS, hosting, almacenamiento, servidores virtuales, cloud computing y demás soluciones tecnológicas.
          </p>

          <h2>2. Entrega de productos digitales</h2>
          <p>
            {AWSQ_COMPANY.brandShort} no realiza envíos físicos para los servicios contemplados en esta política.
          </p>
          <p>
            Los servicios se entregan electrónicamente mediante acceso a plataformas, activación de cuentas, entrega de credenciales o habilitación de recursos tecnológicos.
          </p>
          <p>
            Los tiempos de activación serán los indicados en la descripción del servicio o en la propuesta comercial aceptada.
          </p>

          <h2>3. Cancelación de suscripciones</h2>
          <p>
            Los clientes podrán solicitar la cancelación de renovaciones futuras escribiendo a{' '}
            <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
              {AWSQ_COMPANY.email}
            </a>
            .
          </p>
          <p>
            Deberán indicar el correo asociado a la cuenta, el servicio contratado y el número de pedido o transacción, si lo conocen.
          </p>
          <p>
            Cuando la suscripción haya sido pagada por adelantado, el acceso correspondiente al período contratado se mantendrá hasta su finalización, salvo que las condiciones particulares, el incumplimiento del servicio o la ley establezcan algo diferente.
          </p>

          <h2>4. Derecho de retracto</h2>
          <p>
            Cuando resulte aplicable la legislación colombiana de protección al consumidor, el cliente podrá ejercer el derecho de retracto dentro de los <strong>cinco (5) días hábiles</strong> siguientes a la celebración del contrato de prestación de servicios, en los casos y condiciones establecidos por la ley.
          </p>
          <p>
            De conformidad con el artículo 47 de la Ley 1480 de 2011, existen excepciones, entre ellas los servicios cuya prestación haya comenzado con acuerdo del consumidor.
          </p>
          <p>
            Cada solicitud se evaluará según la naturaleza del servicio, la fecha de contratación, el inicio efectivo de la prestación y la legislación aplicable.
          </p>

          <h2>5. Reembolsos</h2>
          <p>
            {AWSQ_COMPANY.brandShort} atenderá las solicitudes de reembolso cuando exista un derecho legal, un incumplimiento del servicio, una transacción duplicada, un cobro incorrecto o una condición comercial que justifique la devolución.
          </p>
          <p>
            Cuando corresponda legalmente el retracto en comercio electrónico, el reembolso se efectuará dentro del plazo máximo de <strong>quince (15) días calendario</strong>, contado desde que el consumidor ejerza el derecho y cumpla los requisitos legales aplicables.
          </p>
          <p>
            El reembolso se realizará mediante el instrumento de pago original o por otro medio acordado con el cliente, según las opciones disponibles y la normativa aplicable.
          </p>

          <h2>6. Pagos no autorizados y controversias</h2>
          <p>
            Si el cliente identifica un cobro no autorizado, duplicado o incorrecto, deberá comunicarlo a {AWSQ_COMPANY.brandShort} mediante el correo de atención.
          </p>
          <p>
            Cuando proceda la reversión del pago conforme a la legislación aplicable, el cliente podrá ejercer ese derecho y contactar también a la entidad emisora del instrumento de pago utilizado.
          </p>

          <h2>7. Solicitudes y reclamaciones</h2>
          <p>
            Para solicitar una cancelación, retracto o reembolso, el cliente puede escribir a{' '}
            <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
              {AWSQ_COMPANY.email}
            </a>{' '}
            o radicar su solicitud con número de seguimiento en nuestra sección de{' '}
            <Link href="/contacto" className="awsq-legal-link">
              Información Legal y Contacto
            </Link>
            .
          </p>
          <p>
            Se recomienda incluir nombre, correo asociado a la compra, servicio contratado, fecha, importe, referencia de pago y descripción de la solicitud.
          </p>
          <p>
            {AWSQ_COMPANY.brandShort} confirmará la recepción y tramitará la petición dentro de los plazos legales aplicables.
          </p>

          <h2>8. Protección de derechos</h2>
          <p>
            Esta política no elimina ni restringe las garantías y derechos irrenunciables que correspondan a los consumidores conforme a la legislación vigente.
          </p>

          <div className="awsq-legal-signoff">
            <strong>{AWSQ_COMPANY.legalName}</strong><br />
            NIT {AWSQ_COMPANY.nit}<br />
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
