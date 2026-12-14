import Link from 'next/link';
import { AWSQ_COMPANY } from '@/lib/company';

export function Footer() {
  return (
    <footer className="awsq-footer">
      <div className="awsq-container">
        <div className="awsq-footer-grid">
          <div className="awsq-footer-col">
            <div className="awsq-brand" style={{ marginBottom: '16px' }}>
              <span className="awsq-logo-badge">{AWSQ_COMPANY.brandShort}</span>
              <div className="awsq-brand-text">
                <span className="awsq-brand-title">{AWSQ_COMPANY.brandShort}</span>
                <span className="awsq-brand-sub">Advanced Web Software &amp; Quality</span>
              </div>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--awsq-text-secondary)', maxWidth: '340px', margin: '0 0 16px' }}>
              Soluciones de software, SaaS, hosting y cloud computing.
            </p>
            <div style={{ fontSize: '12px', color: 'var(--awsq-text-muted)', lineHeight: '1.7' }}>
              <div><strong>Razón social:</strong> {AWSQ_COMPANY.legalName}</div>
              <div><strong>NIT:</strong> {AWSQ_COMPANY.nit}</div>
              <div><strong>Dirección:</strong> {AWSQ_COMPANY.fullAddress}</div>
              <div>
                <strong>Correo:</strong>{' '}
                <a href={`mailto:${AWSQ_COMPANY.email}`} style={{ color: 'var(--awsq-orange-light)', textDecoration: 'none' }}>
                  {AWSQ_COMPANY.email}
                </a>
              </div>
              <div>
                <strong>Teléfono:</strong>{' '}
                <a href={AWSQ_COMPANY.phoneHref} style={{ color: 'var(--awsq-text-secondary)', textDecoration: 'none' }}>
                  {AWSQ_COMPANY.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="awsq-footer-col">
            <h4>Servicios &amp; Soluciones</h4>
            <ul className="awsq-footer-links">
              <li><Link href="/#servicios" className="awsq-footer-link">Desarrollo de Software &amp; SaaS</Link></li>
              <li><Link href="/#servicios" className="awsq-footer-link">Hosting &amp; Cloud Computing</Link></li>
              <li><Link href="/#metodologia" className="awsq-footer-link">Software Quality Assurance (QA)</Link></li>
              <li><Link href="/#planes" className="awsq-footer-link">Planes y Precios</Link></li>
              <li><Link href="/delivery" className="awsq-footer-link">Entrega Digital y SLA</Link></li>
            </ul>
          </div>

          <div className="awsq-footer-col">
            <h4>Políticas y Legal</h4>
            <ul className="awsq-footer-links">
              <li><Link href="/terminos-y-condiciones" className="awsq-footer-link">Términos y Condiciones</Link></li>
              <li><Link href="/reembolsos" className="awsq-footer-link">Cancelaciones y Reembolsos</Link></li>
              <li><Link href="/privacidad" className="awsq-footer-link">Política de Privacidad</Link></li>
              <li><Link href="/contacto" className="awsq-footer-link">Información Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="awsq-footer-col">
            <h4>Acceso a Clientes</h4>
            <ul className="awsq-footer-links">
              <li><a href={AWSQ_COMPANY.consoleUrl} target="_blank" rel="noopener noreferrer" className="awsq-footer-link">Consola de Facturación AWS</a></li>
              <li><a href={AWSQ_COMPANY.consoleUrl} target="_blank" rel="noopener noreferrer" className="awsq-footer-link">Detalle de Consumos y Reportes</a></li>
              <li><a href={AWSQ_COMPANY.consoleUrl} target="_blank" rel="noopener noreferrer" className="awsq-footer-link">Gestión de Pagos e Invoices</a></li>
              <li><Link href="/contacto" className="awsq-footer-link">Atención y Reclamaciones</Link></li>
            </ul>
          </div>
        </div>

        <div className="awsq-footer-bottom">
          <div>
            &copy; 2026 {AWSQ_COMPANY.legalName} · NIT {AWSQ_COMPANY.nit} · {AWSQ_COMPANY.country}. Todos los derechos reservados.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <Link href="/terminos-y-condiciones" className="awsq-footer-link">Términos y Condiciones</Link>
            <span>&middot;</span>
            <Link href="/reembolsos" className="awsq-footer-link">Reembolsos</Link>
            <span>&middot;</span>
            <Link href="/privacidad" className="awsq-footer-link">Privacidad</Link>
            <span>&middot;</span>
            <Link href="/contacto" className="awsq-footer-link">Contacto</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
