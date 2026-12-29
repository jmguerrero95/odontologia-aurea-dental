import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Info,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  User,
  X,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/format';
import { BrandLogo } from './BrandLogo';
import { LegalModal, type LegalDocType } from './LegalModal';
import { useClinic } from '../context/ClinicContext';

const NAV_ITEMS = [
  { to: '/', label: 'Inicio' },
  { to: '/tratamientos', label: 'Tratamientos' },
  { to: '/casos', label: 'Antes y Después' },
  { to: '/equipo', label: 'Equipo & 3D' },
  { to: '/planes', label: 'Planes & Cuotas' },
  { to: '/urgencias', label: 'Urgencias' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const location = useLocation();
  const { toasts, dismissToast } = useClinic();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const waGeneral = buildWhatsAppUrl(
    `Hola ${BRAND.name}, me gustaría agendar una valoración odontológica.`
  );

  return (
    <div className="flex min-h-screen flex-col bg-porcelain text-ink">
      {/* Top urgency bar */}
      <div className="no-print bg-pine text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11.5px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/urgencias"
              className="inline-flex items-center gap-2 font-bold text-white transition-colors hover:text-gold-light"
            >
              <span className="h-2 w-2 rounded-full bg-[#E86A5B] shadow-[0_0_8px_rgba(232,106,91,0.9)]" />
              Urgencias 24/7: {BRAND.emergencyDisplay}
            </Link>
            <span className="hidden text-gold md:inline">·</span>
            <span className="hidden text-[#C7D8D4] md:inline">
              {BRAND.hoursWeek} · {BRAND.hoursSat}
            </span>
          </div>

          <div className="hidden items-center gap-5 sm:flex">
            <Link
              to="/urgencias"
              className="inline-flex items-center gap-1.5 text-[#C7D8D4] transition-colors hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-light" />
              {BRAND.zone} · {BRAND.addressShort}
            </Link>
            <Link
              to="/portal"
              className="inline-flex items-center gap-1.5 font-bold text-gold-light transition-colors hover:text-white"
            >
              <User className="h-3.5 w-3.5" />
              Portal Pacientes
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky main navbar */}
      <header className="no-print sticky top-0 z-40 border-b border-line glass-surface">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" aria-label={`Ir al inicio de ${BRAND.name}`}>
            <BrandLogo variant="onLight" size="md" />
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13.5px] font-semibold transition-colors ${
                    isActive
                      ? 'font-extrabold text-teal-hover after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2.5px] after:rounded-full after:bg-gold'
                      : 'text-ink hover:text-teal-hover'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              to="/portal"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-white px-4 py-2 text-[13px] font-bold text-pine transition-colors hover:bg-mist"
            >
              <User className="h-4 w-4 text-teal" />
              Portal
            </Link>
            <Link
              to="/agendar"
              className="inline-flex items-center gap-2 rounded-xl bg-teal px-4 py-2 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-teal-hover"
            >
              <Calendar className="h-4 w-4" />
              Agendar Valoración
            </Link>
          </div>

          {/* Mobile quick actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/urgencias"
              aria-label="Urgencias 24 horas"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-danger-border bg-danger-tint text-danger"
            >
              <Plus className="h-5 w-5 stroke-[2.5]" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú de navegación"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-mist text-pine"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-pine text-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal móvil"
        >
          <div className="flex items-center justify-between border-b border-pine-mid px-4 py-4">
            <BrandLogo variant="onDark" size="sm" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-pine-mid bg-pine-soft text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-2">
            {[
              { to: '/', label: 'Inicio', sub: 'Triaje guiado, DSD y reseñas' },
              { to: '/tratamientos', label: 'Tratamientos', sub: 'Catálogo de 8 especialidades clínicas' },
              { to: '/tratamientos/diseno-de-sonrisa-3d', label: 'Diseño de Sonrisa 3D', sub: 'Carillas E-Max y mock-up en boca' },
              { to: '/casos', label: 'Antes y Después & DSD', sub: 'Casos reales y simulador con selfie' },
              { to: '/equipo', label: 'Equipo & Tecnología 3D', sub: 'Doctores RETHUS y suites ISO' },
              { to: '/planes', label: 'Planes & Calculadora', sub: 'Care Club y cuotas 0% interés' },
              { to: '/portal', label: 'Portal del Paciente', sub: 'QR check-in, DSD y radiografías' },
              { to: '/urgencias', label: 'Urgencias 24/7', sub: 'Atención prioritaria < 2 horas', urgent: true },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-xl border px-4 py-2.5 transition-colors ${
                  item.urgent
                    ? 'border-danger bg-pine-soft text-[#FFB7AD]'
                    : 'border-pine-mid bg-pine-soft text-white hover:border-gold/60'
                }`}
              >
                <p className="font-display text-[16.5px] font-bold leading-snug">{item.label}</p>
                <p className="text-[11.5px] text-[#C7D8D4]">{item.sub}</p>
              </Link>
            ))}
          </div>

          <div className="space-y-2.5 border-t border-pine-mid p-4">
            <Link
              to="/agendar"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3.5 text-[14px] font-extrabold text-pine"
            >
              <Calendar className="h-4 w-4" />
              Agendar Valoración Online
            </Link>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-wa px-5 py-3 text-[13.5px] font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Directo Clínica
            </a>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 pb-24 lg:pb-0">{children}</main>

      {/* Footer */}
      <footer className="no-print bg-pine text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <BrandLogo variant="onDark" size="lg" />
              <p className="max-w-sm text-[13.5px] leading-relaxed text-[#C7D8D4]">
                {BRAND.description}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLegalDoc('license')}
                  className="rounded-full border border-pine-mid bg-pine-soft px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-gold-light hover:border-gold"
                >
                  {BRAND.isoBadge}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalDoc('license')}
                  className="rounded-full border border-pine-mid bg-pine-soft px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-gold-light hover:border-gold"
                >
                  Habilitación Salud
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-2">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold-light">
                Tratamientos
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-[#DCE7E4]">
                <li><Link to="/tratamientos/diseno-de-sonrisa-3d" className="hover:text-gold-light">Diseño de Sonrisa 3D</Link></li>
                <li><Link to="/tratamientos/implantes-guiados-3d" className="hover:text-gold-light">Implantes Guiados CBCT</Link></li>
                <li><Link to="/tratamientos/ortodoncia-invisible" className="hover:text-gold-light">Ortodoncia Invisible</Link></li>
                <li><Link to="/tratamientos/aclaramiento-biomimetico" className="hover:text-gold-light">Blanqueamiento Clínico</Link></li>
                <li><Link to="/tratamientos/endodoncia-microscopica" className="hover:text-gold-light">Endodoncia Microscópica</Link></li>
                <li><Link to="/tratamientos/odontopediatria-calm" className="hover:text-gold-light">Odontopediatría</Link></li>
              </ul>
            </div>

            <div className="space-y-3 lg:col-span-2">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold-light">
                Pacientes
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-[#DCE7E4]">
                <li><Link to="/casos" className="hover:text-gold-light">Antes y Después</Link></li>
                <li><Link to="/casos" className="hover:text-gold-light">Simulador Digital DSD</Link></li>
                <li><Link to="/planes" className="hover:text-gold-light">Aurea Care Club</Link></li>
                <li><Link to="/planes" className="hover:text-gold-light">Financiación 0% Interés</Link></li>
                <li><Link to="/portal" className="hover:text-gold-light">Portal del Paciente</Link></li>
                <li><Link to="/equipo" className="hover:text-gold-light">Turismo Dental VIP</Link></li>
              </ul>
            </div>

            <div className="space-y-3.5 lg:col-span-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold-light">
                Sede Principal & Citas
              </p>
              <div className="space-y-2.5 text-[13px] text-[#DCE7E4]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <span>{BRAND.addressFull}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <span>{BRAND.phoneDisplay} · Urgencias 24/7: {BRAND.emergencyDisplay}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <span>{BRAND.email} · {BRAND.domain}</span>
                </p>
              </div>
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-wa px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-wa-hover"
              >
                <MessageCircle className="h-4 w-4" />
                Agendar por WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-pine-mid pt-6 text-[12px] text-[#A9BFBA] sm:flex-row sm:items-center">
            <p>© 2026 {BRAND.legalName} · {BRAND.portfolioNote}</p>
            <div className="flex flex-wrap gap-4">
              <button type="button" onClick={() => setLegalDoc('habeas')} className="hover:text-white">
                Habeas Data
              </button>
              <button type="button" onClick={() => setLegalDoc('consent')} className="hover:text-white">
                Consentimiento Informado
              </button>
              <button type="button" onClick={() => setLegalDoc('license')} className="hover:text-white">
                Habilitación Secretaría de Salud
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile sticky bottom dock */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-8px_24px_rgba(11,43,38,0.1)] lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <Link
            to="/agendar"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal px-4 py-3 text-[13.5px] font-extrabold text-white shadow-sm"
          >
            <Calendar className="h-4 w-4" />
            Agendar Cita
          </Link>
          <a
            href={waGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-wa px-3.5 py-3 text-[12.5px] font-extrabold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WA
          </a>
          <Link
            to="/urgencias"
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-danger-border bg-danger-tint px-3 py-3 text-[12px] font-extrabold text-danger"
          >
            <Phone className="h-3.5 w-3.5" />
            24h
          </Link>
        </div>
      </div>

      {/* Toast stack */}
      <div
        aria-live="polite"
        className="no-print fixed right-4 top-20 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`animate-fade-up flex items-start gap-2.5 rounded-2xl border p-4 text-[13px] font-semibold shadow-clinical ${
              toast.type === 'warning'
                ? 'border-danger-border bg-danger-tint text-pine'
                : toast.type === 'info'
                  ? 'border-teal-border bg-white text-pine'
                  : 'border-wa-border bg-wa-tint text-pine'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wa-hover" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-hover" />
            )}
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Cerrar notificación"
              className="text-muted hover:text-pine"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
};
