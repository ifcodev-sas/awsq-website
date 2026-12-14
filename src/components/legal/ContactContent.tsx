'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AWSQ_COMPANY } from '@/lib/company';

interface TicketReceipt {
  radicado: string;
  createdAt: string;
  name: string;
  email: string;
  typeLabel: string;
  reference: string;
  message: string;
}

const REQUEST_TYPE_LABELS: Record<string, string> = {
  cloud: 'Consulta comercial · Cloud & Software',
  support: 'Soporte técnico',
  billing: 'Facturación y pagos',
  cancellation: 'Cancelación de suscripción',
  refund: 'Solicitud de retracto o reembolso',
  complaint: 'Petición, queja o reclamo (PQR)',
  privacy: 'Derechos de datos personales',
};

export function ContactContent() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState('cloud');
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [receipt, setReceipt] = useState<TicketReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const yyyymmdd = now.toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const radicado = `AWSQ-PQR-${yyyymmdd}-${suffix}`;

    setReceipt({
      radicado,
      createdAt: now.toLocaleString('es-CO', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      name: name.trim(),
      email: email.trim(),
      typeLabel: REQUEST_TYPE_LABELS[requestType] ?? 'Solicitud de atención',
      reference: reference.trim() || 'No especificada',
      message: message.trim(),
    });
    setCopied(false);
  };

  const handleCopyTicket = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.radicado);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = receipt
    ? `mailto:${AWSQ_COMPANY.email}?subject=${encodeURIComponent(
        `[${receipt.radicado}] ${receipt.typeLabel}`
      )}&body=${encodeURIComponent(
        `Radicado: ${receipt.radicado}\nFecha: ${receipt.createdAt}\nNombre: ${receipt.name}\nCorreo: ${receipt.email}\nReferencia / Factura: ${receipt.reference}\n\nDetalle de la solicitud:\n${receipt.message}`
      )}`
    : `mailto:${AWSQ_COMPANY.email}`;

  return (
    <div>
      <Navbar />

      <main className="awsq-legal-container" style={{ maxWidth: '1040px' }}>
        <div className="awsq-legal-header" style={{ textAlign: 'center' }}>
          <div className="awsq-badge-pill">Identificación Oficial y Atención al Cliente</div>
          <h1 className="awsq-legal-title">Información Legal y Contacto</h1>
          <p className="awsq-section-desc" style={{ maxWidth: '680px', margin: '0 auto' }}>
            {AWSQ_COMPANY.brandFull}. {AWSQ_COMPANY.legalName} es una empresa colombiana especializada en soluciones tecnológicas, desarrollo de software, servicios SaaS, alojamiento web y computación en la nube.
          </p>
        </div>

        <div className="awsq-contact-grid">
          {/* Tarjeta de Información del Titular del Comercio */}
          <div
            style={{
              background: 'var(--awsq-card-bg)',
              border: '1px solid var(--awsq-card-border)',
              borderRadius: '14px',
              padding: '32px',
            }}
          >
            <h2 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 20px', color: 'var(--awsq-text-primary)' }}>
              Información del titular del comercio
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px' }}>
              <div>
                <div className="awsq-meta-label">Razón social</div>
                <div style={{ fontWeight: '700', color: 'var(--awsq-text-primary)', marginTop: '2px' }}>
                  {AWSQ_COMPANY.legalName}
                </div>
              </div>

              <div>
                <div className="awsq-meta-label">NIT</div>
                <div style={{ fontWeight: '700', color: 'var(--awsq-text-primary)', marginTop: '2px' }}>
                  {AWSQ_COMPANY.nit}
                </div>
              </div>

              <div>
                <div className="awsq-meta-label">Domicilio legal</div>
                <div style={{ color: 'var(--awsq-text-secondary)', marginTop: '2px' }}>
                  {AWSQ_COMPANY.domicileFull}
                </div>
              </div>

              <div>
                <div className="awsq-meta-label">Dirección de notificación judicial</div>
                <div style={{ color: 'var(--awsq-text-secondary)', marginTop: '2px' }}>
                  {AWSQ_COMPANY.fullAddress}
                </div>
              </div>

              <div>
                <div className="awsq-meta-label">Correo comercial y de atención</div>
                <a
                  href={`mailto:${AWSQ_COMPANY.email}`}
                  className="awsq-legal-link"
                  style={{ fontWeight: '600', marginTop: '2px', display: 'inline-block' }}
                >
                  {AWSQ_COMPANY.email}
                </a>
              </div>

              <div>
                <div className="awsq-meta-label">Teléfono</div>
                <a
                  href={AWSQ_COMPANY.phoneHref}
                  style={{ color: 'var(--awsq-text-primary)', fontWeight: '600', textDecoration: 'none', marginTop: '2px', display: 'inline-block' }}
                >
                  {AWSQ_COMPANY.phone}
                </a>
              </div>

              <div>
                <div className="awsq-meta-label">Sitio web</div>
                <a
                  href={AWSQ_COMPANY.websiteUrl}
                  className="awsq-legal-link"
                  style={{ fontWeight: '600', marginTop: '2px', display: 'inline-block' }}
                >
                  {AWSQ_COMPANY.domain}
                </a>
              </div>

              <div style={{ paddingTop: '14px', borderTop: '1px solid var(--awsq-card-border)' }}>
                <div className="awsq-meta-label">Atención al cliente</div>
                <p style={{ fontSize: '13px', color: 'var(--awsq-text-secondary)', margin: '4px 0 12px', lineHeight: 1.5 }}>
                  Para consultas comerciales, soporte técnico, cancelaciones, reclamaciones o solicitudes de reembolso, comunícate mediante nuestro correo electrónico o el formulario de radicación.
                </p>

                <div className="awsq-meta-label">Pagos</div>
                <p style={{ fontSize: '13px', color: 'var(--awsq-text-secondary)', margin: '4px 0 0', lineHeight: 1.5 }}>
                  Los pagos por servicios contratados a {AWSQ_COMPANY.brandShort} podrán realizarse a través de los métodos electrónicos que se encuentren habilitados en el proceso de compra.
                </p>
              </div>
            </div>
          </div>

          {/* Canal funcional de reclamaciones, PQR y contacto con constancia */}
          <div
            style={{
              background: 'var(--awsq-card-bg)',
              border: '1px solid var(--awsq-card-border)',
              borderRadius: '14px',
              padding: '32px',
            }}
          >
            {receipt ? (
              <div style={{ padding: '8px 0' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: 'rgba(16, 185, 129, 0.14)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    color: '#34d399',
                    fontSize: '12px',
                    fontWeight: '700',
                    marginBottom: '16px',
                  }}
                >
                  Constancia de Solicitud Generada
                </div>

                <h2 style={{ fontSize: '22px', fontWeight: '800', margin: '0 0 8px', color: 'var(--awsq-text-primary)' }}>
                  Radicado: {receipt.radicado}
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--awsq-text-secondary)', margin: '0 0 20px' }}>
                  Conserva este código para dar seguimiento a tu petición ante {AWSQ_COMPANY.legalName}. Para envío formal inmediato a nuestra mesa de atención, confirma el correo con un clic abajo.
                </p>

                <div
                  style={{
                    background: 'rgba(11, 15, 25, 0.7)',
                    border: '1px solid var(--awsq-card-border)',
                    borderRadius: '10px',
                    padding: '16px',
                    fontSize: '13px',
                    color: 'var(--awsq-text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    marginBottom: '20px',
                  }}
                >
                  <div><strong style={{ color: '#fff' }}>Fecha y hora:</strong> {receipt.createdAt}</div>
                  <div><strong style={{ color: '#fff' }}>Solicitante:</strong> {receipt.name} ({receipt.email})</div>
                  <div><strong style={{ color: '#fff' }}>Tipo:</strong> {receipt.typeLabel}</div>
                  <div><strong style={{ color: '#fff' }}>Referencia / Factura:</strong> {receipt.reference}</div>
                  <div><strong style={{ color: '#fff' }}>Detalle:</strong> {receipt.message}</div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <a href={mailtoHref} className="awsq-btn awsq-btn-primary">
                    Enviar constancia a {AWSQ_COMPANY.email}
                  </a>
                  <button type="button" onClick={handleCopyTicket} className="awsq-btn awsq-btn-outline">
                    {copied ? 'Radicado copiado' : 'Copiar radicado'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setName('');
                      setEmail('');
                      setReference('');
                      setMessage('');
                    }}
                    className="awsq-btn awsq-btn-outline"
                  >
                    Nueva solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 8px', color: 'var(--awsq-text-primary)' }}>
                  Canal de Atención, Reclamaciones y PQR
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--awsq-text-secondary)', margin: '0 0 20px' }}>
                  Registra tu consulta comercial, soporte, cancelación, reclamación o solicitud de reembolso. Al enviar obtendrás un código de radicado para seguimiento.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label htmlFor="awsq-contact-name" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--awsq-text-secondary)', marginBottom: '6px' }}>
                      Nombre Completo o Razón Social *
                    </label>
                    <input
                      id="awsq-contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. María López / Empresa S.A.S."
                      style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', background: 'rgba(11,15,25,0.7)', border: '1px solid var(--awsq-card-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="awsq-contact-email" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--awsq-text-secondary)', marginBottom: '6px' }}>
                      Correo Electrónico *
                    </label>
                    <input
                      id="awsq-contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@empresa.com"
                      style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', background: 'rgba(11,15,25,0.7)', border: '1px solid var(--awsq-card-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="awsq-contact-type" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--awsq-text-secondary)', marginBottom: '6px' }}>
                      Tipo de Solicitud
                    </label>
                    <select
                      id="awsq-contact-type"
                      value={requestType}
                      onChange={(e) => setRequestType(e.target.value)}
                      style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', background: '#0b0f19', border: '1px solid var(--awsq-card-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none' }}
                    >
                      {Object.entries(REQUEST_TYPE_LABELS).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="awsq-contact-ref" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--awsq-text-secondary)', marginBottom: '6px' }}>
                      Número de Pedido, Factura o Transacción (opcional)
                    </label>
                    <input
                      id="awsq-contact-ref"
                      type="text"
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder="Ej. Factura #2620003593"
                      style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', background: 'rgba(11,15,25,0.7)', border: '1px solid var(--awsq-card-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="awsq-contact-message" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--awsq-text-secondary)', marginBottom: '6px' }}>
                      Descripción de la Solicitud o Reclamación *
                    </label>
                    <textarea
                      id="awsq-contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe el servicio contratado, fecha, motivo de contacto o seguimiento requerido..."
                      style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', background: 'rgba(11,15,25,0.7)', border: '1px solid var(--awsq-card-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none', resize: 'vertical' }}
                    />
                  </div>

                  <button type="submit" className="awsq-btn awsq-btn-primary" style={{ marginTop: '4px', width: '100%', minHeight: '44px' }}>
                    Radicar Solicitud y Generar Constancia
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Documentos, políticas y Protección al Consumidor (SIC) */}
        <div className="awsq-legal-content" style={{ padding: '28px 32px' }}>
          <h2 style={{ marginTop: 0 }}>Documentos y políticas</h2>
          <ul>
            <li>
              <Link href="/terminos-y-condiciones" className="awsq-legal-link">
                Términos y Condiciones de Compra y Uso de Servicios
              </Link>
            </li>
            <li>
              <Link href="/reembolsos" className="awsq-legal-link">
                Política de Cancelaciones, Reembolsos y Entrega Digital
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="awsq-legal-link">
                Política de Privacidad y Tratamiento de Datos Personales
              </Link>
            </li>
          </ul>

          <h2>Protección al consumidor</h2>
          <p>
            Los consumidores pueden obtener información adicional sobre sus derechos en la{' '}
            <strong>Superintendencia de Industria y Comercio de Colombia</strong>:{' '}
            <a
              href={AWSQ_COMPANY.sicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="awsq-legal-link"
            >
              {AWSQ_COMPANY.sicUrl}
            </a>
          </p>

          <p style={{ marginBottom: 0, fontSize: '13px', color: 'var(--awsq-text-muted)' }}>
            &copy; 2026 {AWSQ_COMPANY.legalName} Todos los derechos reservados.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
