import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Percent,
  Lock,
  Clock,
  CheckCircle2,
  ArrowRight,
  Headphones,
  FileCheck2,
  BadgeCheck,
} from 'lucide-react';
import { OfficialCardsShowcase } from '../components/OfficialCardsShowcase';
import { CONTACT } from '../data/loanData';
import { WhatsappIcon } from '../components/LoanApplicationModal';

interface VentajasPageProps {
  onOpenApply: () => void;
}

export const VentajasPage: React.FC<VentajasPageProps> = ({ onOpenApply }) => {
  const advantages = [
    {
      icon: Clock,
      title: 'Respuesta en menos de 24 horas',
      desc: 'Evaluamos tu solicitud de forma ágil y te comunicamos una respuesta de principio sin esperas innecesarias.',
    },
    {
      icon: ShieldCheck,
      title: 'Máxima Seguridad y Cifrado SSL',
      desc: 'Tus datos personales y financieros se transmiten bajo cifrado TLS 1.3 de alta seguridad conforme al RGPD.',
    },
    {
      icon: Percent,
      title: 'Condiciones Transparentes',
      desc: 'Tipo de interés nominal (TIN) fijo durante toda la vida del préstamo. Sin sorpresas ni costes ocultos.',
    },
    {
      icon: FileCheck2,
      title: '0 € Comisión de Apertura',
      desc: 'No te cobramos gastos de apertura, estudio previo ni comisiones por tramitación de expediente.',
    },
    {
      icon: BadgeCheck,
      title: 'Sin Aval Necesario',
      desc: 'Para la línea particular no necesitas presentar avalista ni hipotecar ningún bien. Estudiamos tu capacidad real de pago.',
    },
    {
      icon: Headphones,
      title: 'Atención Personalizada en WhatsApp',
      desc: 'Un asesor directo atiende tus consultas y te acompaña paso a paso antes, durante y después de la firma.',
    },
  ];

  return (
    <div className="space-y-0">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#040D1A] via-[#0A1E35] to-[#0E2A45] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-sky-200/80 mb-4">
            <Link to="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Ventajas</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-blue-500/20 border border-sky-400/30 px-3.5 py-1 text-xs font-bold text-sky-200">
              Compromiso y Transparencia
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Nuestras Ventajas y Compromiso de Financiación
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              En Prestamo Nova creemos que acceder al crédito debe ser sencillo, claro y
              fiable. Por eso eliminamos la burocracia bancaria tradicional y las comisiones
              innecesarias.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Core Advantages Grid */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              ¿Por Qué Elegirnos?
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0A2540]">
              Diseñado para Proteger Tu Economía
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 shadow-xs hover:border-blue-300 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A2540]">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official 5 Cards Showcase */}
      <OfficialCardsShowcase onOpenApply={onOpenApply} />

      {/* Guarantees Box */}
      <section className="bg-white py-14 sm:py-20 border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-blue-200 bg-blue-50/50 p-8 sm:p-10 text-center space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              Sin Cambiar de Banco y Sin Letra Pequeña
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              No exigimos abrir cuentas adicionales, ni domiciliar recibos, ni contratar
              seguros obligatorios. Recibes la transferencia en tu cuenta bancaria de
              siempre en España.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl shadow-xs border border-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Transferencia directa a tu IBAN
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl shadow-xs border border-slate-200">
                <Lock className="h-4 w-4 text-blue-600" />
                Cifrado bancario seguro
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl shadow-xs border border-slate-200">
                <Percent className="h-4 w-4 text-emerald-600" />
                0% penalización anticipada
              </span>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={onOpenApply}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <span>Solicitar Préstamo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#07192B] hover:bg-[#20bd5a] transition-colors"
              >
                <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                <span>Hablar con un asesor</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VentajasPage;
