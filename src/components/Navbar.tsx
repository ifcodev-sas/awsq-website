'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AWSQ_COMPANY } from '@/lib/company';

const NAV_ITEMS = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#planes', label: 'Planes' },
  { href: '/terminos-y-condiciones', label: 'Términos' },
  { href: '/reembolsos', label: 'Reembolsos' },
  { href: '/privacidad', label: 'Privacidad' },
  { href: '/contacto', label: 'Contacto' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="awsq-navbar">
      <div className="awsq-container">
        <div className="awsq-navbar-inner">
          <Link href="/" className="awsq-brand">
            <span className="awsq-logo-badge">{AWSQ_COMPANY.brandShort}</span>
            <div className="awsq-brand-text">
              <span className="awsq-brand-title">{AWSQ_COMPANY.brandShort}</span>
              <span className="awsq-brand-sub">Advanced Web Software &amp; Quality</span>
            </div>
          </Link>

          <nav aria-label="Navegación principal">
            <ul className="awsq-nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="awsq-nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="awsq-nav-actions">
            <Link href="/contacto" className="awsq-btn awsq-btn-outline">
              Soporte
            </Link>
            <a
              href={AWSQ_COMPANY.consoleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="awsq-btn awsq-btn-primary"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              Consola AWSQ
            </a>

            <button
              type="button"
              className="awsq-mobile-menu-btn"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className={`awsq-mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav aria-label="Menú móvil">
          <ul className="awsq-mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="awsq-mobile-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
