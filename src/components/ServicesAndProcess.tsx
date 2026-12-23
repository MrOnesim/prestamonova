import React from 'react';
import {
  Check,
  ArrowRight,
  SlidersHorizontal,
  CheckCircle2,
  FileText,
  Clock,
  Landmark,
} from 'lucide-react';
import {
  LoanPurposeOption,
  LoanSegment,
  SEGMENT_CONFIG,
  formatIntegerES,
  formatPercentES,
  getEffectiveTin,
  getPurposesForSegment,
} from '../data/loanData';
import { PURPOSE_ICONS } from './HeroSimulator';

interface ServicesAndProcessProps {
  segment: LoanSegment;
  onSimulateService: (service: LoanPurposeOption) => void;
  onApplyService: (service: LoanPurposeOption) => void;
  onExploreBusiness: () => void;
}

export const ServicesAndProcess: React.FC<ServicesAndProcessProps> = ({
  segment,
  onSimulateService,
  onApplyService,
  onExploreBusiness,
}) => {
  const isBusiness = segment === 'empresa';
  const config = SEGMENT_CONFIG[segment];
  const purposes = getPurposesForSegment(segment);
  const businessConfig = SEGMENT_CONFIG.empresa;

  const steps = isBusiness
    ? [
        {
          step: '01',
          icon: FileText,
          title: 'Define tu objetivo y simula tu financiación',
          desc: 'Elige finalidad, importe (desde 25.000 € hasta 1.500.000 €) y plazo (de 12 a 120 meses). La cuota se calcula al instante.',
        },
        {
          step: '02',
          icon: Clock,
          title: 'Estudio de tu proyecto con respuesta en 24 horas',
          desc: 'Un asesor analiza tu plan de negocio y tus cuentas. Recibirás una respuesta de principio en menos de 24 horas laborables.',
        },
        {
          step: '03',
          icon: Landmark,
          title: 'Firma y recibe los fondos en tu cuenta',
          desc: 'Firmamos el contrato en línea y transferimos el importe a la cuenta de tu empresa, con la carencia inicial que hayamos acordado.',
        },
      ]
    : [
        {
          step: '01',
          icon: FileText,
          title: 'Completa el formulario en menos de 5 minutos',
          desc: 'Selecciona el importe (de 1.000 € a 50.000 €) y el plazo de pago. Rellena tus datos personales y laborales de forma 100% digital.',
        },
        {
          step: '02',
          icon: Clock,
          title: 'Evaluación y respuesta en menos de 24 horas',
          desc: 'Analizamos tu capacidad de pago directamente y sin necesidad de aval. Recibirás nuestra propuesta personalizada sin compromiso.',
        },
        {
          step: '03',
          icon: Landmark,
          title: 'Recibe el dinero en tu cuenta en 24-48 horas',
          desc: 'Una vez aprobado y firmado el contrato digitalmente, emitimos la transferencia directa a tu cuenta bancaria actual en España.',
        },
      ];

  return (
    <>
      {/* Servicios financieros del segmento activo */}
      <section
        id="servicios"
        className="scroll-mt-24 border-b border-slate-200/70 bg-slate-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
              Nuestros Servicios
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#040D1A] sm:text-4xl">
              {isBusiness
                ? 'Financiación para cada necesidad de tu negocio'
                : 'Soluciones de financiación adaptadas a cada etapa'}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {isBusiness
                ? 'Desde 25.000 € hasta 1.500.000 €, con plazos de 12 a 120 meses, carencia inicial opcional y un asesor dedicado.'
                : 'Desde 1.000 € hasta 50.000 € con cuota fija mensual, sin avales y 100% online. Selecciona el préstamo que mejor encaja contigo.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {purposes.map((service) => {
              const Icon = PURPOSE_ICONS[service.icon];
              return (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#040D1A] text-emerald-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="text-right">
                        {service.badge && (
                          <span className="mb-1 inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                            {service.badge}
                          </span>
                        )}
                        <div className="font-display tabular-nums text-xs font-bold text-slate-500">
                          TIN desde{' '}
                          <span className="text-sm text-emerald-700">
                            {formatPercentES(getEffectiveTin(service, 'plus'))}
                          </span>
                        </div>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#040D1A]">
                      {service.label}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tabular-nums text-blue-700">
                      Hasta {formatIntegerES(config.maxAmount)} € · Plazo hasta{' '}
                      {config.maxMonths} meses
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.perks.map((perk) => (
                        <li
                          key={perk}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700"
                        >
                          <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSimulateService(service)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      <span>Simular cuota</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyService(service)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-800 cursor-pointer"
                    >
                      <span>Solicitar</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Línea Empresa: plafond 1.500.000 € et privilèges distincts */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-800 bg-[#040D1A] text-white shadow-xl">
            <div className="grid lg:grid-cols-12">
              <div className="p-7 sm:p-10 lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <Landmark className="h-3.5 w-3.5" />
                  Línea Empresa y Profesionales
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  Financiación de hasta{' '}
                  <span className="text-emerald-300">1.500.000 €</span> con privilegios
                  pensados para tu negocio
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  Autónomos, pymes y sociedades tienen condiciones propias: tipos
                  preferentes, plazos más largos, carencia inicial y un asesor que estudia
                  su plan de negocio. Tu empresa merece algo más que un préstamo personal.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {businessConfig.privileges.slice(0, 4).map((privilege) => (
                    <li
                      key={privilege.id}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm text-slate-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="font-medium">{privilege.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={onExploreBusiness}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-[#07192B] shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 cursor-pointer"
                  >
                    <span>Simular financiación empresarial</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-slate-300">
                    TIN preferente desde 3,65% · Hasta 120 meses · Carencia inicial opcional
                  </span>
                </div>
              </div>

              <div className="relative min-h-[240px] lg:col-span-5">
                <img
                  src="https://images.pexels.com/photos/7857531/pexels-photo-7857531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Empresaria financiando el crecimiento de su negocio con Prestamo Nova"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1A] via-[#040D1A]/25 to-transparent lg:bg-gradient-to-r lg:from-[#040D1A] lg:via-[#040D1A]/10 lg:to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    Importe máximo para empresas
                  </span>
                  <div className="font-display tabular-nums text-2xl font-extrabold">
                    1.500.000 €
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona & requisitos (adaptés au segment) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                  {isBusiness ? 'Proceso para empresas' : 'Cómo funciona'}
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-[#040D1A] sm:text-4xl">
                  {isBusiness
                    ? 'Financia tu proyecto empresarial en 3 pasos'
                    : 'Consigue tu préstamo en 3 sencillos pasos'}
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  {isBusiness
                    ? 'Un circuito ágil y profesional, con el rigor que espera tu empresa y la atención de un asesor especializado.'
                    : 'Sin desplazamientos a sucursales, sin papeleos innecesarios y con información clara desde el primer minuto.'}
                </p>
              </div>

              <div className="space-y-5">
                {steps.map((item) => {
                  const StepIcon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="flex gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 font-display text-sm font-extrabold text-white shadow-sm">
                        <StepIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                          Paso {item.step}
                        </span>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-[#040D1A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
                <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                  <img
                    src={config.requirementsImage}
                    alt={
                      isBusiness
                        ? 'Empresaria gestionando su negocio con Prestamo Nova'
                        : 'Pareja celebrando la aprobación de su proyecto con Prestamo Nova'
                    }
                    className="h-full w-full object-cover opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1A] via-[#040D1A]/30 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <span className="inline-block rounded-md bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold text-[#07192B]">
                      {isBusiness ? 'Documentación para empresas' : 'Documentación Mínima'}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold">
                      {config.requirementsTitle}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 p-6">
                  <p className="text-sm text-slate-600">{config.requirementsNote}</p>
                  <ul className="space-y-3">
                    {config.requirements.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
