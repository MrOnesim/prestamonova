import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Calculator,
  User,
  Briefcase,
  HelpCircle,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT } from '../data/loanData';

export const PrestamoNovaLogo: React.FC<{
  darkText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ darkText = true, size = 'md' }) => {
  const tile =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${tile} flex shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-black/5`}
      >
        <svg
          viewBox="0 0 140 140"
          className="h-[78%] w-[78%] transition-transform duration-200 group-hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M70 12 L116 38 C120 40.3 122.5 44.5 122.5 49 L122.5 91 C122.5 95.5 120 99.7 116 102 L70 128 C66 130.3 61 130.3 57 128 L11 102 C7 99.7 4.5 95.5 4.5 91 L4.5 49 C4.5 44.5 7 40.3 11 38 L57 12 C61 9.7 66 9.7 70 12 Z"
            stroke="#040D1A"
            strokeWidth="11"
            strokeLinejoin="round"
            fill="#FFFFFF"
          />
          <path
            d="M26 76 L44 58 C46.5 55.5 50.5 55.5 53 58 L57 62 C59.5 64.5 59.5 68.5 57 71 L39 89 C36.5 91.5 32.5 91.5 30 89 L26 85 C23.5 82.5 23.5 78.5 26 76 Z"
            fill="#00B494"
          />
          <path
            d="M44 86 L70 60 C72.5 57.5 76.5 57.5 79 60 L82 63 C84.5 65.5 84.5 69.5 82 72 L56 98 C53.5 100.5 49.5 100.5 47 98 L44 95 C41.5 92.5 41.5 88.5 44 86 Z"
            fill="#00B494"
          />
          <path
            d="M68 44 L98 45 C100.5 45.2 102 48 101 50.3 L93 80 C92 83.5 87 84 85.5 80.5 L80 69 L69 64 C65.5 62.5 65.8 57.8 69.5 57 Z"
            fill="#00B494"
          />
        </svg>
      </div>
      <span
        className={`font-sans ${textSize} font-extrabold tracking-tight ${
          darkText ? 'text-[#040D1A]' : 'text-white'
        }`}
      >
        Prestamo<span className="text-[#33C4A8]">Nova</span>
      </span>
    </div>
  );
};

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const NAV_ITEMS = [
  { to: '/simulador', label: 'Simulador', icon: Calculator },
  { to: '/prestamo-personal', label: 'Préstamo personal', icon: User },
  { to: '/prestamo-empresa', label: 'Empresas', icon: Briefcase },
  { to: '/ventajas', label: 'Ventajas', icon: ShieldCheck },
  { to: '/opiniones', label: 'Opiniones', icon: null },
  { to: '/faq', label: 'Preguntas frecuentes', icon: HelpCircle },
  { to: '/contacto', label: 'Contacto', icon: Phone },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '*';
  const overHero = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        overHero
          ? 'bg-transparent'
          : 'border-b border-[#0A1E35]/10 bg-[#FAF7F2]/95 backdrop-blur-md'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B494] focus-visible:ring-offset-2 rounded-2xl"
          aria-label="Prestamo Nova - Inicio"
        >
          <PrestamoNovaLogo darkText={!overHero} />
        </Link>

        {/* Enlaces de escritorio */}
        <div
          className={`hidden items-center gap-1 rounded-full px-2 py-1.5 lg:flex ${
            overHero ? 'bg-white/10 backdrop-blur-md ring-1 ring-white/20' : 'bg-white ring-1 ring-[#0A1E35]/8'
          }`}
        >
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-xs font-bold transition-colors xl:text-[13px] ${
                  isActive
                    ? overHero
                      ? 'bg-white text-[#040D1A]'
                      : 'bg-[#E8F8F4] text-[#007A66]'
                    : overHero
                    ? 'text-white/85 hover:bg-white/15 hover:text-white'
                    : 'text-[#354B62] hover:bg-[#F3EFE8] hover:text-[#040D1A]'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className={`hidden h-11 w-11 items-center justify-center rounded-2xl transition-all hover:scale-105 sm:flex ${
              overHero
                ? 'bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30'
                : 'bg-[#25D366] text-white shadow-sm'
            }`}
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>

          {/* Botón menú píldora / cuadrado, como en la referencia */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#040D1A] shadow-sm ring-1 ring-black/5 transition-all hover:bg-[#E8F8F4] cursor-pointer lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Panel de menú editorial */}
      {mobileOpen && (
        <div className="animate-fade-in border-t border-[#0A1E35]/10 bg-[#FAF7F2] shadow-2xl max-h-[calc(100vh-76px)] overflow-y-auto">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#70889D]">
                Navegación
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg transition-colors ${
                        isActive
                          ? 'bg-[#E8F8F4] text-[#007A66]'
                          : 'text-[#040D1A] hover:bg-white'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      {Icon && <Icon className="h-4 w-4 text-[#00B494]" />}
                      <span className="font-display">{label}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 opacity-40" />
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#70889D]">
                Solicitud directa
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/prestamo-personal"
                  className="rounded-2xl border border-[#0A1E35]/10 bg-white p-4 transition hover:border-[#00B494]"
                >
                  <User className="h-5 w-5 text-[#00B494]" />
                  <p className="mt-2 font-sans text-sm font-extrabold text-[#040D1A]">
                    Personal
                  </p>
                  <p className="mt-0.5 text-xs text-[#556B80]">Hasta 50.000 €</p>
                </Link>
                <Link
                  to="/prestamo-empresa"
                  className="rounded-2xl border border-[#0A1E35]/10 bg-white p-4 transition hover:border-[#00B494]"
                >
                  <Briefcase className="h-5 w-5 text-[#00B494]" />
                  <p className="mt-2 font-sans text-sm font-extrabold text-[#040D1A]">
                    Empresa
                  </p>
                  <p className="mt-0.5 text-xs text-[#556B80]">Hasta 1.500.000 €</p>
                </Link>
              </div>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-primary w-full px-5 py-3.5 text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Hablar con un asesor · {CONTACT.phone}</span>
              </a>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs text-[#556B80]">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#007A66]"
                >
                  <Phone className="h-3.5 w-3.5" /> {CONTACT.phone}
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#007A66]"
                >
                  <Mail className="h-3.5 w-3.5" /> {CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
