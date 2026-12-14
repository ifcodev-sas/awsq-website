import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AWSQ_COMPANY } from '@/lib/company';

export function PrivacyContent() {
  return (
    <div>
      <Navbar />

      <main className="awsq-legal-container">
        <div className="awsq-legal-header">
          <div className="awsq-badge-pill">Protección de Datos · Ley 1581 de 2012</div>
          <h1 className="awsq-legal-title">Política de Privacidad y Tratamiento de Datos Personales</h1>
          <div className="awsq-legal-updated">
            {AWSQ_COMPANY.legalName} — NIT {AWSQ_COMPANY.nit} · Última actualización: {AWSQ_COMPANY.updatedDate}
          </div>
        </div>

        <article className="awsq-legal-content">
          <div className="awsq-legal-meta-box">
            <div className="awsq-legal-meta-row">
              <strong>Responsable del tratamiento</strong>
              {AWSQ_COMPANY.legalName}
            </div>
            <div className="awsq-legal-meta-row">
              <strong>NIT</strong>
              {AWSQ_COMPANY.nit}
            </div>
            <div className="awsq-legal-meta-row">
              <strong>Dirección</strong>
              {AWSQ_COMPANY.fullAddress}
            </div>
            <div className="awsq-legal-meta-row">
              <strong>Correo y teléfono</strong>
              {AWSQ_COMPANY.email} · {AWSQ_COMPANY.phone}
            </div>
          </div>

          <h2>1. Responsable del tratamiento</h2>
          <p>
            <strong>{AWSQ_COMPANY.legalName}</strong>, sociedad constituida en Colombia, identificada con{' '}
            <strong>NIT {AWSQ_COMPANY.nit}</strong> y domiciliada en {AWSQ_COMPANY.domicile}, es responsable del tratamiento de los datos personales que recopile en el desarrollo de sus actividades comerciales y tecnológicas, conforme a la Ley 1581 de 2012.
          </p>
          <p>Datos de contacto:</p>
          <ul>
            <li><strong>Dirección:</strong> {AWSQ_COMPANY.fullAddress}.</li>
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
          </ul>

          <h2>2. Datos recopilados</h2>
          <p>
            Según el servicio contratado, {AWSQ_COMPANY.brandShort} podrá recopilar información como nombres, datos de contacto, identificación tributaria, información empresarial, datos de facturación, registros de acceso, información técnica necesaria para prestar el servicio y datos relacionados con las transacciones.
          </p>
          <p>
            {AWSQ_COMPANY.brandShort} no solicitará a sus clientes que envíen números completos de tarjetas de crédito ni códigos de seguridad mediante correo electrónico o canales de soporte.
          </p>

          <h2>3. Finalidades del tratamiento</h2>
          <p>Los datos serán utilizados, según corresponda, para:</p>
          <ul>
            <li>Registrar y administrar cuentas de clientes.</li>
            <li>Gestionar contratos, suscripciones y pedidos.</li>
            <li>Prestar servicios de software, hosting y cloud computing.</li>
            <li>Procesar, verificar y conciliar pagos.</li>
            <li>Emitir facturas y cumplir obligaciones legales.</li>
            <li>Atender consultas, solicitudes y reclamaciones.</li>
            <li>Prevenir operaciones fraudulentas y proteger la seguridad de los servicios.</li>
            <li>Comunicar información operativa relevante sobre los productos contratados.</li>
          </ul>
          <p>
            El envío de comunicaciones comerciales no necesarias para prestar el servicio se realizará conforme a las autorizaciones y reglas legales aplicables.
          </p>

          <h2>4. Proveedores y terceros</h2>
          <p>
            Para prestar sus servicios, {AWSQ_COMPANY.brandShort} podrá utilizar proveedores de infraestructura tecnológica, alojamiento, comunicaciones, facturación y procesamiento de pagos.
          </p>
          <p>
            El tratamiento de datos por estos proveedores estará sujeto a las condiciones contractuales y medidas de protección correspondientes.
          </p>
          <p>
            Cuando el tratamiento implique transferencia o transmisión internacional de datos personales, se observarán los requisitos previstos por la normativa aplicable.
          </p>

          <h2>5. Derechos de los titulares</h2>
          <p>
            Los titulares de datos personales podrán ejercer, en los casos previstos por la ley, sus derechos a conocer, actualizar, rectificar y solicitar la supresión de información, así como revocar autorizaciones y presentar consultas o reclamos.
          </p>
          <p>
            Las solicitudes podrán enviarse a{' '}
            <a href={`mailto:${AWSQ_COMPANY.email}`} className="awsq-legal-link">
              {AWSQ_COMPANY.email}
            </a>
            .
          </p>
          <p>
            El titular deberá proporcionar información suficiente para permitir la identificación y atención segura de su solicitud.
          </p>
          <p>
            {AWSQ_COMPANY.brandShort} responderá dentro de los plazos establecidos por la legislación colombiana.
          </p>

          <h2>6. Seguridad de la información</h2>
          <p>
            {AWSQ_COMPANY.brandShort} adoptará medidas técnicas, organizativas y administrativas apropiadas para proteger los datos personales y prevenir el acceso no autorizado, la pérdida, alteración o divulgación indebida.
          </p>

          <h2>7. Conservación de datos</h2>
          <p>
            Los datos serán conservados durante el tiempo necesario para las finalidades autorizadas, la ejecución de los contratos y el cumplimiento de obligaciones legales y contables.
          </p>
          <p>
            Una vez desaparezcan las finalidades y obligaciones que justifiquen su conservación, serán eliminados, anonimizados o tratados conforme a la normativa aplicable.
          </p>

          <h2>8. Cookies y tecnologías similares</h2>
          <p>
            Si el sitio utiliza cookies u otras tecnologías de seguimiento, {AWSQ_COMPANY.brandShort} informará sobre sus finalidades y permitirá gestionar las preferencias de los usuarios cuando la normativa lo requiera.
          </p>
          <p>
            Las cookies no esenciales estarán sujetas a las autorizaciones que correspondan.
          </p>

          <h2>9. Modificaciones</h2>
          <p>
            {AWSQ_COMPANY.brandShort} podrá actualizar esta política y publicará su versión vigente a través de sus canales oficiales.
          </p>

          <div className="awsq-legal-signoff">
            <strong>{AWSQ_COMPANY.legalName}</strong><br />
            NIT {AWSQ_COMPANY.nit}<br />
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
