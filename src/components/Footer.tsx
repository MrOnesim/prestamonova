import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail } from 'lucide-react';
import { PrestamoNovaLogo } from './Navbar';
import { CONTACT } from '../data/loanData';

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

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#040D1A] text-[#CDDCE9]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block focus:outline-none">
              <PrestamoNovaLogo darkText={false} />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Solicita tu préstamo personal o la financiación de tu empresa con
              Prestamo Nova. Proceso rápido, condiciones competitivas y respuesta
              en 24 horas. Préstamos personales de 1.000 € a 50.000 € y línea Empresa
              de hasta 1.500.000€, 100% online en toda España.
            </p>
            <div className="flex flex-col gap-2 pt-1 text-xs">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp oficial: {CONTACT.phone}</span>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{CONTACT.email}</span>
              </a>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-emerald-400 ring-1 ring-white/10">
              <ShieldCheck className="h-4 w-4" />
              <span>Transacciones confidenciales con cifrado TLS 1.3</span>
            </div>
          </div>

          {/* Column 2: Financiación */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Financiación
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link
                  to="/prestamo-personal"
                  className="hover:text-white transition-colors"
                >
                  Préstamo Personal (hasta 50.000 €)
                </Link>
              </li>
              <li>
                <Link
                  to="/prestamo-empresa"
                  className="hover:text-white transition-colors"
                >
                  Préstamo Empresa (hasta 1.500.000 €)
                </Link>
              </li>
              <li>
                <Link
                  to="/simulador"
                  className="hover:text-white transition-colors"
                >
                  Simulador de Cuotas & Amortización
                </Link>
              </li>
              <li>
                <Link
                  to="/prestamo-personal"
                  className="hover:text-white transition-colors"
                >
                  Reformas, Hogar y Vehículos
                </Link>
              </li>
              <li>
                <Link
                  to="/prestamo-empresa"
                  className="hover:text-white transition-colors"
                >
                  Circulante & Expansión Empresarial
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Navegación */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navegación
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/ventajas" className="hover:text-white transition-colors">
                  Ventajas
                </Link>
              </li>
              <li>
                <Link to="/opiniones" className="hover:text-white transition-colors">
                  Opiniones
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Información Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Información Legal
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link
                  to="/aviso-legal"
                  className="hover:text-white transition-colors"
                >
                  Aviso Legal
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-privacidad"
                  className="hover:text-white transition-colors"
                >
                  Política de Privacidad (RGPD)
                </Link>
              </li>
              <li>
                <Link
                  to="/terminos-condiciones"
                  className="hover:text-white transition-colors"
                >
                  Condiciones Generales e INE
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-cookies"
                  className="hover:text-white transition-colors"
                >
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory credit transparency disclosure */}
        <div className="mt-8 space-y-3 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-300">
              Información transparente conforme a la Ley 16/2011 de Contratos de Crédito al Consumo:
            </strong>{' '}
            Prestamo Nova ofrece préstamos personales de 1.000 € a 50.000 €, con
            plazos de devolución de 12 a 84 meses, TIN fijo desde 5,10% hasta
            13,90% y TAE hasta 14,95%. La línea Empresa y Profesionales financia de
            25.000 € a 1.500.000 €, con plazos de 12 a 120 meses, TIN preferente
            desde 3,65% hasta 9,50%, TAE hasta 11,20% y carencia inicial opcional de
            hasta 6 meses. Las condiciones finales se determinan en función del
            importe, el plazo y el análisis de solvencia. Comisión de apertura:
            0,00 €. Cancelación anticipada total o parcial: 0,00 %.
          </p>
          <p>
            <strong className="text-slate-300">
              Ejemplo representativo (línea personal):
            </strong>{' '}
            Para un importe solicitado de 10.000 € a devolver en 48 cuotas
            mensuales iguales con un TIN fijo del 5,10% (TAE 5,22%), la cuota
            mensual será de 230,74 € y el importe total adeudado por el consumidor
            será de 11.075,52 €. La concesión está sujeta al estudio previo de
            capacidad de pago y a la información precontractual normalizada
            europea (INE).
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-500 border-t border-white/5">
            <span>
              © {new Date().getFullYear()} Prestamo Nova. Todos los derechos
              reservados.
              {' · '}
              <Link
                to="/admin"
                className="transition hover:text-emerald-400"
                title="Acceso restringido al personal autorizado"
              >
                Espacio Admin
              </Link>
            </span>
            <span>
              <a
                href={`mailto:${CONTACT.email}`}
                className="hover:text-white transition-colors"
              >
                {CONTACT.email}
              </a>{' '}
              ·{' '}
              <a
                href={CONTACT.phoneHref}
                className="hover:text-white transition-colors"
              >
                {CONTACT.phone}
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
