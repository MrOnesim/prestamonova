import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  ShieldCheck,
  Percent,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
  Table2,
  Check,
} from 'lucide-react';
import {
  LOAN_PURPOSES,
  LoanProfileId,
  LoanPurposeOption,
  SEGMENT_CONFIG,
  calculateLoanSummary,
  formatCurrencyES,
  formatIntegerES,
  formatPercentES,
  getEffectiveTin,
  CONTACT,
} from '../data/loanData';
import { PURPOSE_ICONS } from '../components/HeroSimulator';
import { WhatsappIcon } from '../components/LoanApplicationModal';

interface PersonalLoansPageProps {
  onOpenApply: () => void;
  onOpenAmortization: (amount: number, months: number, tin: number, label: string) => void;
}

export const PersonalLoansPage: React.FC<PersonalLoansPageProps> = ({
  onOpenApply,
  onOpenAmortization,
}) => {
  const config = SEGMENT_CONFIG.personal;
  const personalPurposes = LOAN_PURPOSES.filter((p) => p.segment === 'personal');

  const [selectedPurpose, setSelectedPurpose] = useState<LoanPurposeOption>(
    personalPurposes[0]
  );
  const [amount, setAmount] = useState<number>(12000);
  const [months, setMonths] = useState<number>(48);
  const [profileId, setProfileId] = useState<LoanProfileId>('estandar');

  const effectiveTin = getEffectiveTin(selectedPurpose, profileId);
  const calc = calculateLoanSummary(amount, months, effectiveTin);

  const amountProgress =
    ((amount - config.minAmount) / (config.maxAmount - config.minAmount)) * 100;
  const monthProgress =
    ((months - config.minMonths) / (config.maxMonths - config.minMonths)) * 100;

  const handleWhatsappConsult = () => {
    const lines = [
      `*CONSULTA PRÉSTAMO PERSONAL - PRESTAMO NOVA*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `🎯 *Finalidad:* ${selectedPurpose.label}`,
      `💰 *Monto Solicitado:* ${formatCurrencyES(amount, 0)}`,
      `⏱️ *Plazo de Devolución:* ${months} meses`,
      `💳 *Cuota Estimada:* ${formatCurrencyES(calc.monthlyPayment)}/mes`,
      `📈 *TIN:* ${formatPercentES(calc.tin)} | *TAE:* ${formatPercentES(calc.tae)}`,
      `💶 *Total a Devolver:* ${formatCurrencyES(calc.totalPayment)}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `_Hola, he configurado mi préstamo personal en la web y me gustaría recibir información para formalizarlo._`,
    ];
    window.open(
      `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank'
    );
  };

  return (
    <div className="space-y-0">
      {/* Page Hero Header */}
      <section className="bg-gradient-to-br from-[#040D1A] via-[#0A1E35] to-[#0E2A45] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-sky-200/80 mb-4">
            <Link to="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Préstamo Personal</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-white/10 px-3.5 py-1 text-xs font-bold text-sky-200">
              <User className="h-3.5 w-3.5 text-emerald-400" />
              <span>Financiación para Particulares · Desde 1.000 € hasta 50.000 €</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Préstamos Personales Rápidos, Flexibles y Sin Aval
            </h1>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Haz realidad tus proyectos con una cuota mensual fija adaptada a tu
              economía. Desde reformas o compra de coche hasta gastos imprevistos y
              estudios. Sin comisiones ocultas y con respuesta en menos de 24 horas.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Sin aval ni cambiar de banco
              </span>
              <span className="flex items-center gap-1.5">
                <Percent className="h-4 w-4 text-emerald-400" />
                0 € comisión de apertura
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Cancelación anticipada gratuita
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Simulator for Personal Loans */}
      <section className="bg-slate-50 py-14 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Calcula Tu Cuota Personal
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              Simulador de Préstamo Personal
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Ajusta el importe de 1.000 € a 50.000 € y el plazo hasta 120 meses. La cuota es
              fija y constante durante todo el contrato.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              {/* Purpose Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  ¿Para qué necesitas el préstamo?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {personalPurposes.map((p) => {
                    const Icon = PURPOSE_ICONS[p.icon];
                    const active = p.id === selectedPurpose.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSelectedPurpose(p);
                          setAmount(p.defaultAmount);
                          setMonths(p.defaultMonths);
                        }}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-100'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0 text-blue-600" />
                        <span className="truncate">{p.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Amount Slider */}
              <div>
                <div className="flex items-end justify-between gap-3 mb-2">
                  <label className="text-sm font-bold text-[#0A2540]">
                    Monto Solicitado (€)
                  </label>
                  <span className="font-display text-2xl font-extrabold text-blue-700 tabular-nums">
                    {formatIntegerES(amount)} €
                  </span>
                </div>
                <input
                  type="range"
                  min={config.minAmount}
                  max={config.maxAmount}
                  step={config.amountStep}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="nova-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #00B494 0%, #00B494 ${amountProgress}%, #E4E9EE ${amountProgress}%, #E4E9EE 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-[11px] text-slate-400 tabular-nums">
                  <span>1.000 €</span>
                  <span>25.000 €</span>
                  <span>50.000 €</span>
                </div>
              </div>

              {/* Duration Slider */}
              <div>
                <div className="flex items-end justify-between gap-3 mb-2">
                  <label className="text-sm font-bold text-[#0A2540]">
                    Duración de Rembolso (meses)
                  </label>
                  <span className="font-display text-xl font-extrabold text-[#0A2540] tabular-nums">
                    {months} meses
                  </span>
                </div>
                <input
                  type="range"
                  min={config.minMonths}
                  max={config.maxMonths}
                  step={config.monthStep}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="nova-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #00B494 0%, #00B494 ${monthProgress}%, #E4E9EE ${monthProgress}%, #E4E9EE 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-[11px] text-slate-400 tabular-nums">
                  <span>12 meses</span>
                  <span>48 meses</span>
                  <span>120 meses</span>
                </div>
              </div>

              {/* Profile */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Tu Perfil de Ingresos
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {config.profiles.map((pr) => {
                    const active = pr.id === profileId;
                    return (
                      <button
                        key={pr.id}
                        type="button"
                        onClick={() => setProfileId(pr.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-100'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs font-bold text-[#0A2540]">
                            {pr.label}
                          </span>
                          {pr.tinDiscount > 0 && (
                            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded-full">
                              −{pr.tinDiscount.toFixed(2)} pp
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{pr.hint}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Summary Box */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#040D1A] to-[#0A1E35] p-6 sm:p-8 text-white shadow-xl space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-sky-300 font-bold">
                  Cuota Mensual Fija
                </span>
                <div className="mt-2 font-display text-4xl font-extrabold text-white tabular-nums">
                  {formatCurrencyES(calc.monthlyPayment)}
                  <span className="text-sm font-normal text-slate-300"> / mes</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-y border-white/10 py-4 text-center">
                <div>
                  <span className="block text-[11px] text-slate-300">TIN Fijo</span>
                  <strong className="text-sm font-extrabold text-white tabular-nums">
                    {formatPercentES(calc.tin)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-300">TAE</span>
                  <strong className="text-sm font-extrabold text-white tabular-nums">
                    {formatPercentES(calc.tae)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-300">Comisión</span>
                  <strong className="text-sm font-extrabold text-emerald-400">
                    0,00 €
                  </strong>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-200">
                <div className="flex justify-between">
                  <span>Importe solicitado:</span>
                  <strong className="text-white tabular-nums">
                    {formatCurrencyES(amount, 0)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Plazo acordado:</span>
                  <strong className="text-white tabular-nums">{months} meses</strong>
                </div>
                <div className="flex justify-between">
                  <span>Intereses totales:</span>
                  <strong className="text-white tabular-nums">
                    {formatCurrencyES(calc.totalInterest)}
                  </strong>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 font-bold text-white text-sm">
                  <span>Total adeudado:</span>
                  <strong className="tabular-nums">
                    {formatCurrencyES(calc.totalPayment)}
                  </strong>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 px-4 text-sm font-bold text-[#07192B] hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <span>Solicitar este Préstamo Personal</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsappConsult}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 px-4 text-xs font-extrabold text-[#07192B] hover:bg-[#20bd5a] transition-all cursor-pointer"
                >
                  <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                  <span>Consultar esta cuota por WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenAmortization(amount, months, effectiveTin, selectedPurpose.label)
                  }
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Table2 className="h-3.5 w-3.5" />
                  <span>Ver tabla de amortización</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 6 Personal Financing Services Grid */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Destinos de Financiación
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0A2540]">
              6 Soluciones Adaptadas a Tus Proyectos
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Cada modalidad tiene condiciones optimizadas para asegurar la máxima
              rapidez y el tipo de interés más conveniente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalPurposes.map((item) => {
              const Icon = PURPOSE_ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        TIN desde {formatPercentES(getEffectiveTin(item, 'plus'))}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540]">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                      {item.perks.map((p, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPurpose(item);
                        setAmount(item.defaultAmount);
                        setMonths(item.defaultMonths);
                        window.scrollTo({ top: 400, behavior: 'smooth' });
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      <span>Simular</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenApply}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-blue-700 py-2.5 text-xs font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer"
                    >
                      <span>Solicitar</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="bg-slate-50 py-14 border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm">
            <h2 className="font-display text-2xl font-extrabold text-[#0A2540]">
              Requisitos mínimos para solicitar un préstamo personal
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              El proceso es 100% digital y no requiere avalista ni cambiar de banco:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Ser mayor de 18 años y residir en España.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>DNI o NIE en vigor (fotocopia legible).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Ingresos netos mensuales estables (mínimo 450 €/mes).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Titularidad de una cuenta bancaria con IBAN español.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PersonalLoansPage;
