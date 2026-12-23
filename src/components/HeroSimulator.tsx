import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Info,
  Lock,
  Mail,
  Percent,
  ShieldCheck,
  Table2,
  Users,
  Hammer,
  Car,
  Layers,
  GraduationCap,
  Plane,
  HeartPulse,
  Wallet,
  Wrench,
  Store,
  Package,
  TrendingUp,
} from 'lucide-react';
import {
  CONTACT,
  LoanCalculationResult,
  LoanProfileId,
  LoanPurposeId,
  LoanSegment,
  PurposeIcon,
  SEGMENT_CONFIG,
  formatCurrencyES,
  formatIntegerES,
  formatPercentES,
  getPurposesForSegment,
} from '../data/loanData';
import { WhatsappIcon } from './LoanApplicationModal';

interface HeroSimulatorProps {
  segment: LoanSegment;
  profileId: LoanProfileId;
  amount: number;
  months: number;
  purposeId: LoanPurposeId;
  calculation: LoanCalculationResult;
  onChangeSegment: (segment: LoanSegment) => void;
  onChangeProfile: (profileId: LoanProfileId) => void;
  onChangeAmount: (amount: number) => void;
  onChangeMonths: (months: number) => void;
  onChangePurpose: (id: LoanPurposeId) => void;
  onOpenApply: () => void;
  onOpenAmortization: () => void;
}

export const PURPOSE_ICONS: Record<PurposeIcon, React.ElementType> = {
  hammer: Hammer,
  car: Car,
  layers: Layers,
  graduation: GraduationCap,
  plane: Plane,
  heart: HeartPulse,
  wallet: Wallet,
  wrench: Wrench,
  store: Store,
  package: Package,
  users: Users,
  trendingUp: TrendingUp,
};

const HERO_IMAGE =
  'https://images.pexels.com/photos/4247819/pexels-photo-4247819.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800';

export const HeroSimulator: React.FC<HeroSimulatorProps> = ({
  segment,
  profileId,
  amount,
  months,
  purposeId,
  calculation,
  onChangeSegment,
  onChangeProfile,
  onChangeAmount,
  onChangeMonths,
  onChangePurpose,
  onOpenApply,
  onOpenAmortization,
}) => {
  const [email, setEmail] = useState('');
  const [simulationSent, setSimulationSent] = useState(false);

  const config = SEGMENT_CONFIG[segment];
  const purposes = getPurposesForSegment(segment);
  const activePurpose =
    purposes.find((p) => p.id === purposeId) ?? purposes[0];
  const profiles = config.profiles;

  const amountProgress =
    ((amount - config.minAmount) / (config.maxAmount - config.minAmount)) * 100;
  const monthProgress =
    ((months - config.minMonths) / (config.maxMonths - config.minMonths)) * 100;

  const handleSegmentClick = (next: LoanSegment) => {
    if (next !== segment) {
      onChangeSegment(next);
      setSimulationSent(false);
    }
  };

  const handleSimulationEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) return;
    setSimulationSent(true);
  };

  const handleWhatsappSimulation = () => {
    const lines = [
      `*SIMULACIÓN DE PRÉSTAMO - PRESTAMO NOVA*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `🏢 *Línea:* ${segment === 'empresa' ? 'Préstamo Empresa' : 'Préstamo Personal'}`,
      `🎯 *Finalidad:* ${activePurpose.label}`,
      `💰 *Monto Solicitado:* ${formatCurrencyES(amount, 0)}`,
      `⏱️ *Plazo de Devolución:* ${months} meses`,
      `💳 *Cuota Mensual Fija:* ${formatCurrencyES(calculation.monthlyPayment)}/mes`,
      `📈 *TIN Fijo:* ${formatPercentES(calculation.tin)} | *TAE:* ${formatPercentES(calculation.tae)}`,
      `💶 *Total a Devolver:* ${formatCurrencyES(calculation.totalPayment)}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `_Hola, he calculado esta cuota en su simulador y deseo solicitar información para tramitarlo._`,
    ];
    const waUrl = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank');
  };

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#0F294E] to-[#13386B] text-white"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 18%, rgba(56, 189, 248, 0.35), transparent 45%), radial-gradient(circle at 82% 78%, rgba(16, 185, 129, 0.32), transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left copy */}
            <div className="space-y-7 lg:col-span-7">
              <div className="space-y-4">
                <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Obtén el préstamo que necesitas con{' '}
                  <span className="bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">
                    condiciones competitivas
                  </span>
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  Solicita tu préstamo personal con las mejores condiciones. Respuesta
                  rápida en <strong className="text-white">24 horas</strong> y proceso{' '}
                  <strong className="text-white">100% online</strong> y sencillo. Para
                  empresas y autónomos, financiación de hasta{' '}
                  <strong className="text-white">1.500.000 €</strong> con privilegios
                  exclusivos.
                </p>
              </div>

              {/* Original CTA labels */}
              <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-4 text-base font-bold text-[#07192B] shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400 active:scale-[0.99] cursor-pointer"
                >
                  <span>Solicitar Préstamo Ahora</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-base font-semibold text-white transition-all hover:bg-white/15"
                >
                  <span>Ver Servicios</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-300 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Sin cambiar de banco
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-sky-400" />
                  Cancelación anticipada 0 €
                </span>
                <span>
                  {segment === 'personal'
                    ? 'TIN fijo desde 5,10%'
                    : 'TIN preferente desde 3,65%'}
                </span>
              </div>
            </div>

            {/* Right visual */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-slate-950/50">
                  <img
                    src={HERO_IMAGE}
                    alt="Pareja planificando su préstamo personal con Prestamo Nova"
                    className="h-[430px] w-full object-cover sm:h-[500px]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/15 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                          {segment === 'personal'
                            ? 'Préstamo personal'
                            : 'Línea empresa y profesionales'}
                        </div>
                        <div className="font-display tabular-nums text-2xl font-extrabold text-white">
                          Hasta {formatIntegerES(config.maxAmount)} €
                        </div>
                      </div>
                      <div className="rounded-xl bg-emerald-500 px-3 py-2 text-right">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#07192B]">
                          TIN desde
                        </div>
                        <div className="font-display tabular-nums text-lg font-extrabold text-[#07192B]">
                          {formatPercentES(config.tinMin)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ SIMULADOR ============================ */}
      <section
        id="simulador"
        className="scroll-mt-28 border-b border-slate-200/70 bg-slate-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Simulador de préstamo
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl">
              Calcula tu cuota al instante, sin compromiso
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Elige el tipo de financiación, tu objetivo, el importe y el plazo: la
              estimación se actualiza al momento.
            </p>
          </div>

          {/* Tabs + trust badges */}
          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="inline-flex rounded-2xl bg-slate-200/70 p-1.5"
              role="tablist"
              aria-label="Tipo de financiación"
            >
              {(['personal', 'empresa'] as LoanSegment[]).map((seg) => {
                const active = segment === seg;
                const Icon = seg === 'personal' ? Users : Briefcase;
                return (
                  <button
                    key={seg}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSegmentClick(seg)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all cursor-pointer sm:px-5 ${
                      active
                        ? 'bg-white text-blue-700 shadow-md'
                        : 'text-slate-500 hover:text-blue-700'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {SEGMENT_CONFIG[seg].tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: ShieldCheck, label: 'Sin gastos de apertura' },
                { icon: Percent, label: 'Tipo fijo garantizado' },
                { icon: Lock, label: 'Datos cifrados' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* ----------------- Controls card ----------------- */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-40px_rgba(12,36,64,0.5)] sm:p-8">
              <p className="text-sm font-bold text-[#0B1F3A]">
                ¿Cuál es tu objetivo?
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {purposes.map((purpose) => {
                  const Icon = PURPOSE_ICONS[purpose.icon];
                  const active = purpose.id === activePurpose.id;
                  return (
                    <button
                      key={purpose.id}
                      type="button"
                      onClick={() => onChangePurpose(purpose.id)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-100'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-blue-600' : 'text-slate-400'
                        }`}
                      />
                      <span className="leading-tight">{purpose.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Amount */}
              <div className="mt-8">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <label
                    htmlFor="loan-amount-range"
                    className="text-sm font-bold text-[#0B1F3A]"
                  >
                    ¿Cuánto quieres solicitar?
                  </label>
                  <span className="font-display tabular-nums text-3xl font-extrabold tracking-tight text-blue-700">
                    {formatIntegerES(amount)} €
                  </span>
                </div>
                <input
                  id="loan-amount-range"
                  type="range"
                  min={config.minAmount}
                  max={config.maxAmount}
                  step={config.amountStep}
                  value={amount}
                  onChange={(e) => onChangeAmount(Number(e.target.value))}
                  className="nova-slider mt-3 w-full"
                  style={{
                    background: `linear-gradient(to right, #1d4ed8 0%, #1d4ed8 ${amountProgress}%, #e2e8f0 ${amountProgress}%, #e2e8f0 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-[11px] font-medium tabular-nums text-slate-400">
                  {config.amountTicks.map((tick) => (
                    <span key={tick}>{formatIntegerES(tick)} €</span>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {config.amountPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChangeAmount(preset)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        amount === preset
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      {formatIntegerES(preset)} €
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {config.amountRangeNote} · {config.durationNote}
                </p>
              </div>

              {/* Duration */}
              <div className="mt-7">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <label
                    htmlFor="loan-months-range"
                    className="text-sm font-bold text-[#0B1F3A]"
                  >
                    ¿En cuántos meses quieres devolverlo?
                  </label>
                  <span className="font-display tabular-nums text-2xl font-extrabold tracking-tight text-[#0B1F3A]">
                    {months} <span className="text-base font-bold text-slate-500">meses</span>
                  </span>
                </div>
                <input
                  id="loan-months-range"
                  type="range"
                  min={config.minMonths}
                  max={config.maxMonths}
                  step={config.monthStep}
                  value={months}
                  onChange={(e) => onChangeMonths(Number(e.target.value))}
                  className="nova-slider mt-3 w-full"
                  style={{
                    background: `linear-gradient(to right, #1d4ed8 0%, #1d4ed8 ${monthProgress}%, #e2e8f0 ${monthProgress}%, #e2e8f0 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-[11px] font-medium tabular-nums text-slate-400">
                  {config.monthTicks.map((tick) => (
                    <span key={tick}>{tick} meses</span>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {config.monthPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChangeMonths(preset)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        months === preset
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      {preset} meses
                    </button>
                  ))}
                </div>
              </div>

              {/* Profile */}
              <div className="mt-7">
                <span className="text-sm font-bold text-[#0B1F3A]">Perfil</span>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {profiles.map((profile) => {
                    const active = profile.id === profileId;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => onChangeProfile(profile.id)}
                        className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-100'
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display text-sm font-bold ${
                              active ? 'text-blue-800' : 'text-slate-800'
                            }`}
                          >
                            {profile.label}
                          </span>
                          {profile.tinDiscount > 0 && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                              −{profile.tinDiscount.toFixed(2).replace('.', ',')} pp
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {profile.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs text-sky-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  <strong>Cuota fija garantizada:</strong> el tipo de interés y la cuota
                  mensual no cambian durante toda la vida del préstamo. Sin comisiones
                  ocultas.
                </p>
              </div>
            </div>

            {/* ----------------- Results panel ----------------- */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F3A] via-[#0F294E] to-[#13386B] p-6 text-white shadow-[0_24px_70px_-40px_rgba(12,36,64,0.8)] sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 85% 10%, rgba(16, 185, 129, 0.4), transparent 45%)',
                }}
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-200">
                    Cuota mensual estimada
                  </span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                    Tasa fija
                  </span>
                </div>

                <div className="mt-2 flex items-end gap-2">
                  <span className="font-display tabular-nums text-4xl font-extrabold leading-none tracking-tight text-white">
                    {formatCurrencyES(calculation.monthlyPayment)}
                  </span>
                  <span className="pb-1 text-sm font-medium text-slate-300">
                    /mes
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      TIN fijo
                    </span>
                    <span className="font-display tabular-nums text-base font-bold text-white">
                      {formatPercentES(calculation.tin)}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      TAE
                    </span>
                    <span className="font-display tabular-nums text-base font-bold text-white">
                      {formatPercentES(calculation.tae)}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      Plazo
                    </span>
                    <span className="font-display tabular-nums text-base font-bold text-white">
                      {months} m
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
                  <div className="flex justify-between gap-3 text-slate-300">
                    <span>Importe solicitado</span>
                    <span className="tabular-nums text-white">
                      {formatCurrencyES(amount, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 text-slate-300">
                    <span>Intereses totales</span>
                    <span className="tabular-nums text-white">
                      {formatCurrencyES(calculation.totalInterest)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 text-slate-300">
                    <span>Comisión de apertura</span>
                    <span className="tabular-nums text-emerald-300">0,00 €</span>
                  </div>
                  <div className="flex justify-between gap-3 border-t border-white/10 pt-3 font-bold text-white">
                    <span>Total a devolver</span>
                    <span className="tabular-nums">
                      {formatCurrencyES(calculation.totalPayment)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenApply}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-4 text-base font-bold text-[#07192B] shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400 active:scale-[0.99] cursor-pointer"
                >
                  <span>{config.applyLabel}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenAmortization}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                >
                  <Table2 className="h-4 w-4" />
                  <span>Ver cuadro de amortización</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsappSimulation}
                  className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#07192B] shadow-md hover:bg-[#20bd5a] transition-all cursor-pointer"
                >
                  <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                  <span>Consultar esta cuota por WhatsApp</span>
                </button>

                {/* Email simulation */}
                {simulationSent ? (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3.5 text-xs text-emerald-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <p>
                      Simulación preparada para <strong>{email}</strong>: cuota de{' '}
                      {formatCurrencyES(calculation.monthlyPayment)} durante {months}{' '}
                      meses. Revisa tu bandeja de entrada.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSimulationEmail} className="mt-5">
                    <label
                      htmlFor="simulation-email"
                      className="block text-xs font-semibold text-slate-300"
                    >
                      Recibir esta simulación por correo
                    </label>
                    <div className="mt-2 flex gap-2">
                      <div className="relative flex-1">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="simulation-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="tu@email.com"
                          className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="shrink-0 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20 cursor-pointer"
                      >
                        Enviar
                      </button>
                    </div>
                  </form>
                )}

                <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                  <strong className="text-slate-300">Ejemplo representativo:</strong>{' '}
                  {formatCurrencyES(amount, 0)} a {months} meses, TIN fijo{' '}
                  {formatPercentES(calculation.tin)} ({formatPercentES(calculation.tae)}{' '}
                  TAE), {months} cuotas de{' '}
                  {formatCurrencyES(calculation.monthlyPayment)}. Total adeudado:{' '}
                  {formatCurrencyES(calculation.totalPayment)}. Comisión de apertura:
                  0,00 €. Simulación orientativa sujeta a estudio de solvencia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
