import React from 'react';
import { Link } from 'react-router-dom';
import { useMediaQuery } from 'react-responsive';
import {
  ArrowRight,
  User,
  Briefcase,
  ShieldCheck,
  Percent,
  Lock,
  ChevronRight,
  Clock,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { OfficialCardsShowcase } from '../components/OfficialCardsShowcase';
import { CONTACT, NOVA_TESTIMONIALS, NOVA_FAQS } from '../data/loanData';
import { MobileHomeRedesign } from '../components/MobileHomeRedesign';

interface HomePageProps {
  onOpenApply: () => void;
}

// ============================================================================
// COMPOSANT DESKTOP ORIGINAL (inchangé)
// ============================================================================
const DesktopHomePage: React.FC<HomePageProps> = ({ onOpenApply }) => {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#0F294E] to-[#13386B] text-white py-16 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 18%, rgba(56, 189, 248, 0.35), transparent 45%), radial-gradient(circle at 82% 78%, rgba(16, 185, 129, 0.32), transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-sky-200 backdrop-blur-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {/* Soluciones financieras transparentes y a tu medida removed */}
              </div>

              <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                Obtén el préstamo que necesitas con{' '}
                <span className="bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">
                  condiciones competitivas
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Solicita tu préstamo personal o la financiación de tu negocio con las
                mejores condiciones del mercado. Respuesta rápida en menos de 24 horas,
                proceso 100% online y sin letra pequeña.
              </p>

              {/* Two Product Cards Selector */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <Link
                  to="/prestamo-personal"
                  className="group rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all hover:bg-white/20 hover:border-emerald-400"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-sky-300">
                      <User className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                      Hasta 50.000 €
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                    Préstamo Personal
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Reformas, coches, salud, estudios o unificación sin aval y cuota fija.
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-sky-300 group-hover:translate-x-1 transition-transform">
                    <span>Ver condiciones particulares</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>

                <Link
                  to="/prestamo-empresa"
                  className="group rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all hover:bg-white/20 hover:border-emerald-400"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-blue-400/20 px-2.5 py-0.5 text-xs font-bold text-sky-300">
                      Hasta 1.500.000 €
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                    Préstamo Empresa
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Circulante, maquinaria, expansión y carencia inicial de hasta 6 meses.
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-emerald-300 group-hover:translate-x-1 transition-transform">
                    <span>Ver privilegios empresa</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-base font-bold text-[#07192B] shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <span>Solicitar Préstamo Ahora</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <Link
                  to="/simulador"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-base font-semibold text-white hover:bg-white/15 transition-all"
                >
                  <span>Abrir Simulador de Cuotas</span>
                </Link>
              </div>

              {/* Trust Footer */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Sin cambiar de banco
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-sky-400" />
                  Cancelación anticipada 0 €
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Percent className="h-4 w-4 text-emerald-400" />
                  TIN fijo durante todo el plazo
                </span>
              </div>
            </div>

            {/* Right Photo Preview */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/4247819/pexels-photo-4247819.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
                    alt="Prestamo Nova - Financiación en España"
                    className="h-[430px] w-full object-cover sm:h-[480px]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                          Respuesta Rápida
                        </span>
                        <div className="font-display text-xl font-extrabold text-white">
                          En menos de 24 horas
                        </div>
                      </div>
                      <Link
                        to="/contacto"
                        className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-[#07192B] hover:bg-emerald-400 transition-colors"
                      >
                        Hablar con asesor
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official 5 Cards Showcase */}
      <OfficialCardsShowcase onOpenApply={onOpenApply} />

      {/* Quick Access Grid to Multi-Page Sections */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Explora Nuestro Sitio
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0A2540] sm:text-4xl">
              Nuestras Páginas y Servicios Especializados
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Cada necesidad financiera tiene su propio espacio detallado con
              condiciones claras y transparentes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              to="/prestamo-personal"
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <User className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540] group-hover:text-blue-700 transition-colors">
                Página: Préstamo Personal
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Descubre los 6 destinos de financiación para particulares: reformas,
                compra de vehículo, reunificación, salud y estudios.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-700 group-hover:gap-2 transition-all">
                <span>Acceder a Préstamos Personales</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>

            <Link
              to="/prestamo-empresa"
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540] group-hover:text-emerald-700 transition-colors">
                Página: Préstamo Empresa
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Línea de hasta 1.500.000 € para autónomos y sociedades: tipos preferentes,
                carencia de hasta 6 meses y asesor dedicado.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-emerald-700 group-hover:gap-2 transition-all">
                <span>Acceder a Financiación Empresa</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>

            <Link
              to="/simulador"
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Percent className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540] group-hover:text-blue-700 transition-colors">
                Página: Simulador Financiero
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Calcula tu cuota exacta al instante con tabla de amortización completa y
                opción de exportación en CSV.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-700 group-hover:gap-2 transition-all">
                <span>Calcular Cuotas Ahora</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>

            <Link
              to="/ventajas"
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540] group-hover:text-blue-700 transition-colors">
                Página: Ventajas y Garantías
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Nuestros principios de transparencia: 0€ de comisión de apertura,
                cancelación anticipada gratuita y sin letra pequeña.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-700 group-hover:gap-2 transition-all">
                <span>Conocer nuestras ventajas</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>

            <Link
              to="/opiniones"
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540] group-hover:text-blue-700 transition-colors">
                Página: Opiniones y Clientes
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Lee los testimonios reales de clientes que ya han financiado sus
                proyectos personales y negocios en España.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-700 group-hover:gap-2 transition-all">
                <span>Ver testimonios</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>

            <Link
              to="/contacto"
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540] group-hover:text-emerald-700 transition-colors">
                Página: Contacto & WhatsApp
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Escríbenos directamente a través de WhatsApp o por correo electrónico.
                Respuesta garantizada en menos de 24 horas.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-emerald-700 group-hover:gap-2 transition-all">
                <span>Contactar ahora</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview Band */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Testimonios Reales
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                Clientes satisfechos en toda España
              </h2>
            </div>
            <Link
              to="/opiniones"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline"
            >
              <span>Ver todas las opiniones</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {NOVA_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between"
              >
                <p className="text-sm leading-relaxed text-slate-700 italic">
                  "{item.quote}"
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 font-display text-sm font-bold text-white">
                    {item.initials}
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-[#0A2540]">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">{item.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top FAQ preview */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Dudas Frecuentes
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              Preguntas comunes sobre nuestros préstamos
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {NOVA_FAQS.slice(0, 3).map((faq) => (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <h3 className="font-display text-base font-bold text-[#0A2540]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <span>Ver todas las preguntas frecuentes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final WhatsApp Action Banner */}
      <section className="bg-gradient-to-r from-[#0B1F3A] via-[#12315E] to-blue-800 py-16 text-white text-center px-4">
        <div className="mx-auto max-w-3xl space-y-4">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold">
            ¿Listo para poner en marcha tu proyecto?
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto">
            Completa tu solicitud en 5 minutos o contacta directamente con nuestro asesor
            a través de WhatsApp para recibir respuesta inmediata.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={onOpenApply}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-[#07192B] shadow-md hover:bg-emerald-400 transition-all cursor-pointer"
            >
              <span>Solicitar Préstamo Ahora</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 py-3.5 text-sm font-extrabold text-[#07192B] shadow-md hover:bg-[#20bd5a] transition-all"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Chatear en WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// COMPOSANT PRINCIPAL RESPONSIVE
// ============================================================================
export const HomePage: React.FC<HomePageProps> = ({ onOpenApply }) => {
  // Détection mobile : < 768px (tablet portrait et mobile)
  const isMobile = useMediaQuery({ maxWidth: 767 });

  // Affichage conditionnel selon la taille d'écran
  if (isMobile) {
    return <MobileHomeRedesign onOpenApply={onOpenApply} />;
  }

  return <DesktopHomePage onOpenApply={onOpenApply} />;
};

export default HomePage;
