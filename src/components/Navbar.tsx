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
} from 'lucide-react';
import { CONTACT } from '../data/loanData';

export const PrestamoNovaLogo: React.FC<{
  darkText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ darkText = true, size = 'md' }) => {
  const iconSize =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textTitle =
    size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';
  const textSub =
    size === 'sm'
      ? 'text-[13px]'
      : size === 'lg'
      ? 'text-[19px]'
      : 'text-[15px]';

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Official Prestamo Nova Hexagon Emblem */}
      <svg
        viewBox="0 0 140 140"
        className={`${iconSize} shrink-0 transition-transform duration-200 group-hover:scale-105`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M70 12 L116 38 C120 40.3 122.5 44.5 122.5 49 L122.5 91 C122.5 95.5 120 99.7 116 102 L70 128 C66 130.3 61 130.3 57 128 L11 102 C7 99.7 4.5 95.5 4.5 91 L4.5 49 C4.5 44.5 7 40.3 11 38 L57 12 C61 9.7 66 9.7 70 12 Z"
          stroke={darkText ? '#0A2540' : '#FFFFFF'}
          strokeWidth="11"
          strokeLinejoin="round"
          fill={darkText ? '#FFFFFF' : 'rgba(255,255,255,0.06)'}
        />
        <path
          d="M26 76 L44 58 C46.5 55.5 50.5 55.5 53 58 L57 62 C59.5 64.5 59.5 68.5 57 71 L39 89 C36.5 91.5 32.5 91.5 30 89 L26 85 C23.5 82.5 23.5 78.5 26 76 Z"
          fill="#00A868"
        />
        <path
          d="M44 86 L70 60 C72.5 57.5 76.5 57.5 79 60 L82 63 C84.5 65.5 84.5 69.5 82 72 L56 98 C53.5 100.5 49.5 100.5 47 98 L44 95 C41.5 92.5 41.5 88.5 44 86 Z"
          fill="#00A868"
        />
        <path
          d="M68 44 L98 45 C100.5 45.2 102 48 101 50.3 L93 80 C92 83.5 87 84 85.5 80.5 L80 69 L69 64 C65.5 62.5 65.8 57.8 69.5 57 Z"
          fill="#00A868"
        />
      </svg>

      {/* Official Typography: PRESTAMO / NOVA stacked */}
      <div className="flex flex-col font-display font-extrabold uppercase leading-[0.95] tracking-tight">
        <span
          className={`${textTitle} tracking-[0.02em] ${
            darkText ? 'text-[#0A2540]' : 'text-white'
          }`}
        >
          PRESTAMO
        </span>
        <span
          className={`${textSub} tracking-[0.14em] ${
            darkText ? 'text-[#0A2540]' : 'text-white'
          }`}
        >
          NOVA
        </span>
      </div>
    </div>
  );
};

const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on outside click
  useEffect(() => {
    const handleClickOutside = () => {
      setMobileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      <nav
        className={`w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md shadow-slate-900/5 border-b border-slate-200/80'
            : 'bg-white border-b border-slate-200/70'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo Brand */}
          <Link
            to="/"
            className="group focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-xl"
            aria-label="Prestamo Nova - Inicio"
          >
            <PrestamoNovaLogo darkText size="md" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* Desktop Navigation Links - Inicio removed */}
            {/* Préstamos Mega Dropdown - removed */}

            <NavLink
              to="/simulador"
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-blue-700'
                }`
              }
            >
              <Calculator className="h-4 w-4 text-slate-400" />
              <span>Simulador</span>
            </NavLink>

            <NavLink
              to="/faq"
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-blue-700'
                }`
              }
            >
              Preguntas Frecuentes
            </NavLink>

            <NavLink
              to="/contacto"
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-blue-700'
                }`
              }
            >
              Contacto
            </NavLink>
          </div>

          {/* Right Action: Direct WhatsApp Chat Badge */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50/80 px-3.5 py-2 text-xs font-bold text-[#0D632F] shadow-xs transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#07192B]"
              aria-label="Contactar por WhatsApp"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]"></span>
              </div>
              <WhatsAppIcon className="h-4 w-4 text-[#25D366] group-hover:text-[#07192B] transition-colors" />
              <span className="tracking-tight font-display font-extrabold">
                WhatsApp
              </span>
              <span className="hidden xl:inline text-[11px] font-semibold opacity-85">
                {CONTACT.phone}
              </span>
            </a>
          </div>

          {/* Mobile Right Bar: WhatsApp quick tap + Hamburger Button */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-2.5 py-2 text-xs font-extrabold text-[#07192B] shadow-xs"
              aria-label="Abrir WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden xs:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Drawer Overlay */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-2xl animate-fade-in max-h-[calc(100vh-64px)] overflow-y-auto">
            {/* Quick Segment Links */}
            <div className="mb-4 grid grid-cols-2 gap-2">
              <Link
                to="/prestamo-personal"
                className={`flex items-center justify-center gap-1.5 rounded-xl p-2.5 text-xs font-bold border transition-all ${
                  location.pathname === '/prestamo-personal'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>Personal (50k €)</span>
              </Link>
              <Link
                to="/prestamo-empresa"
                className={`flex items-center justify-center gap-1.5 rounded-xl p-2.5 text-xs font-bold border transition-all ${
                  location.pathname === '/prestamo-empresa'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>Empresa (1,5M €)</span>
              </Link>
            </div>

            {/* Navigation items */}
            <div className="flex flex-col space-y-1">
              <NavLink
                to="/prestamo-personal"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <User className="h-4 w-4 text-blue-600" />
                <span>Préstamo Personal</span>
              </NavLink>

              <NavLink
                to="/prestamo-empresa"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <Briefcase className="h-4 w-4 text-blue-600" />
                <span>Préstamo Empresa</span>
              </NavLink>

              <NavLink
                to="/simulador"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <Calculator className="h-4 w-4 text-blue-600" />
                <span>Simulador de Cuotas</span>
              </NavLink>

              <NavLink
                to="/faq"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <HelpCircle className="h-4 w-4 text-blue-600" />
                <span>Preguntas Frecuentes</span>
              </NavLink>

              <NavLink
                to="/contacto"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <Phone className="h-4 w-4 text-blue-600" />
                <span>Contacto Directo</span>
              </NavLink>
            </div>

            {/* Mobile Contact Quick Card */}
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]"></span>
                  </div>
                  <span className="text-xs font-extrabold text-[#0D632F]">
                    Asesor WhatsApp en línea
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  Respuesta inmediata
                </span>
              </div>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-extrabold text-[#07192B] shadow-sm hover:bg-[#20bd5a] transition-all"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#07192B]" />
                <span>Abrir chat en WhatsApp ({CONTACT.phone})</span>
              </a>

              <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-slate-600">
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center gap-1 hover:text-blue-700"
                >
                  <Phone className="h-3 w-3" />
                  <span>{CONTACT.phone}</span>
                </a>
                <span>·</span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-1 hover:text-blue-700"
                >
                  <Mail className="h-3 w-3" />
                  <span>E-mail</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
