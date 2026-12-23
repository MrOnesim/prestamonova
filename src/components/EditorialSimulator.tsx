import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Info,
  Mail,
  ShieldCheck,
  Table2,
  User,
  Percent,
  Landmark,
  Clock,
} from 'lucide-react';
import {
  LoanProfileId,
  LoanPurposeId,
  LoanSegment,
  SEGMENT_CONFIG,
  calculateLoanSummary,
  formatCurrencyES,
  formatPercentES,
  getEffectiveTin,
  getPurposeById,
  getPurposesForSegment,
} from '../data/loanData';
import { PURPOSE_ICONS } from './HeroSimulator';

interface EditorialSimulatorProps {
  onOpenApplyWith: (params: {
    segment: LoanSegment;
    profileId: LoanProfileId;
    amount: number;
    months: number;
    purposeId: LoanPurposeId;
  }) => void;
  onOpenAmortization: (
    amount: number,
    months: number,
    tin: number,
    purposeLabel: string
  ) => void;
}

export const EditorialSimulator: React.FC<EditorialSimulatorProps> = ({
  onOpenApplyWith,
  onOpenAmortization,
}) => {
  const [segment, setSegment] = useState<LoanSegment>('personal');
  const [profileId, setProfileId] = useState<LoanProfileId>('estandar');
  const [purposeId, setPurposeId] = useState<LoanPurposeId>('trabajos');
  const [amount, setAmount] = useState<number>(10000);
  const [months, setMonths] = useState<number>(18);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const config = SEGMENT_CONFIG[segment];
  const purposes = getPurposesForSegment(segment);
  const activePurpose = getPurposeById(purposeId, segment);
  const tin = getEffectiveTin(activePurpose, profileId);
  const calculation = useMemo(
    () => calculateLoanSummary(amount, months, tin),
    [amount, months, tin]
  );

  const amountProgress =
    ((amount - config.minAmount) / (config.maxAmount - config.minAmount)) * 100;
  const monthProgress =
    ((months - config.minMonths) / (config.maxMonths - config.minMonths)) * 100;

  const handleSegment = (next: LoanSegment) => {
    if (next === segment) return;
    const nextConfig = SEGMENT_CONFIG[next];
    setSegment(next);
    setProfileId('estandar');
    setPurposeId(nextConfig.defaultPurposeId);
    setAmount(next === 'personal' ? 10000 : 150000);
    setMonths(next === 'personal' ? 18 : 48);
    setEmailSent(false);
  };

  const handlePurpose = (id: LoanPurposeId) => {
    setPurposeId(id);
    const target = getPurposeById(id, segment);
    if (segment === 'personal') {
      setAmount(Math.min(config.maxAmount, Math.max(config.minAmount, target.defaultAmount)));
      setMonths(target.defaultMonths);
    }
  };

  const handleEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) return;
    setEmailSent(true);
  };

  return (
    <section id="simulador" className="scroll-mt-24 bg-white px-4 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="eyebrow">Simulador</span>
          <h2 className="mt-5 text-4xl leading-[1.08] text-[#040D1A] sm:text-5xl lg:text-6xl">
            Calcula tu mensualidad{' '}
            <span className="text-[#00B494]">al céntimo</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#556B80] sm:text-lg">
            Importe, plazo, perfil: cada parámetro actualiza al instante el TIN, el
            TAE y el coste total a cargo del consumidor.
          </p>
        </div>

        {/* Pestañas de producto + sellos de confianza */}
        <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="inline-flex w-fit rounded-2xl bg-[#DAE7EE]/70 p-1.5"
            role="tablist"
            aria-label="Tipo de financiación"
          >
            {(['personal', 'empresa'] as LoanSegment[]).map((seg) => {
              const active = segment === seg;
              const Icon = seg === 'personal' ? User : Briefcase;
              return (
                <button
                  key={seg}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSegment(seg)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer sm:px-5 ${
                    active
                      ? 'bg-white text-[#040D1A] shadow-sm'
                      : 'text-[#556B80] hover:text-[#040D1A]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {seg === 'personal' ? 'Préstamo personal' : 'Préstamo profesional'}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { icon: ShieldCheck, label: 'Seguridad bancaria' },
              { icon: Landmark, label: 'Sin aval ni fiador' },
              { icon: Clock, label: 'Crédito en 24 h' },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1E35]/12 bg-white px-3.5 py-2 text-xs font-bold text-[#354B62]"
              >
                <Icon className="h-3.5 w-3.5 text-[#00B494]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          {/* ---------------------- Controles ---------------------- */}
          <div className="rounded-[28px] border border-[#0A1E35]/10 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(4,13,26,0.5)] sm:p-8">
            <p className="font-sans text-sm font-extrabold text-[#040D1A]">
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
                    onClick={() => handlePurpose(purpose.id)}
                    className={`flex items-center gap-2 rounded-2xl border px-3 py-3 text-left text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'border-[#0A1E35]/40 bg-[#EAF1F4] text-[#040D1A] shadow-xs'
                        : 'border-[#0A1E35]/10 bg-white text-[#556B80] hover:border-[#00B494]/60'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#007A66]' : 'text-[#9BB0C2]'
                      }`}
                    />
                    <span className="leading-tight">{purpose.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Importe */}
            <div className="mt-8">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <label
                  htmlFor="editorial-amount"
                  className="font-sans text-sm font-extrabold text-[#040D1A]"
                >
                  ¿Cuánto quieres pedir?
                </label>
                <span className="tabular-nums font-display text-3xl text-[#007A66] sm:text-4xl">
                  {formatCurrencyES(amount, 0)}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#70889D]">
                {config.amountRangeNote}
              </p>
              <input
                id="editorial-amount"
                type="range"
                min={config.minAmount}
                max={config.maxAmount}
                step={config.amountStep}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="nova-slider mt-4 w-full"
                style={{
                  background: `linear-gradient(to right, #00B494 0%, #00B494 ${amountProgress}%, #E4E9EE ${amountProgress}%, #E4E9EE 100%)`,
                }}
              />
              <div className="mt-2 flex justify-between text-[11px] font-semibold tabular-nums text-[#70889D]">
                {config.amountTicks.map((tick) => (
                  <span key={tick}>{formatCurrencyES(tick, 0)}</span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {config.amountPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                      amount === preset
                        ? 'border-[#00B494] bg-[#E8F8F4] text-[#007A66]'
                        : 'border-[#0A1E35]/12 bg-white text-[#354B62] hover:border-[#00B494]/60'
                    }`}
                  >
                    {formatCurrencyES(preset, 0)}
                  </button>
                ))}
              </div>
            </div>

            {/* Plazo */}
            <div className="mt-8">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <label
                  htmlFor="editorial-months"
                  className="font-sans text-sm font-extrabold text-[#040D1A]"
                >
                  ¿En cuántos meses?
                </label>
                <span className="tabular-nums font-display text-3xl text-[#040D1A] sm:text-4xl">
                  {months} <span className="text-xl text-[#556B80]">meses</span>
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#70889D]">
                {config.durationNote}
              </p>
              <input
                id="editorial-months"
                type="range"
                min={config.minMonths}
                max={config.maxMonths}
                step={config.monthStep}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="nova-slider mt-4 w-full"
                style={{
                  background: `linear-gradient(to right, #00B494 0%, #00B494 ${monthProgress}%, #E4E9EE ${monthProgress}%, #E4E9EE 100%)`,
                }}
              />
              <div className="mt-2 flex justify-between text-[11px] font-semibold tabular-nums text-[#70889D]">
                {config.monthTicks.map((tick) => (
                  <span key={tick}>{tick} meses</span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {config.monthPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setMonths(preset)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                      months === preset
                        ? 'border-[#00B494] bg-[#E8F8F4] text-[#007A66]'
                        : 'border-[#0A1E35]/12 bg-white text-[#354B62] hover:border-[#00B494]/60'
                    }`}
                  >
                    {preset} meses
                  </button>
                ))}
              </div>
            </div>

            {/* Perfil */}
            <div className="mt-8">
              <span className="font-sans text-sm font-extrabold text-[#040D1A]">
                Perfil
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {config.profiles.map((profile) => {
                  const active = profile.id === profileId;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setProfileId(profile.id)}
                      className={`rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#007A66] bg-[#EAF1F4] ring-1 ring-[#007A66]/20'
                          : 'border-[#0A1E35]/12 bg-white hover:border-[#00B494]/60'
                      }`}
                    >
                      <span className="block font-sans text-sm font-extrabold text-[#040D1A]">
                        {profile.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#556B80]">
                        {profile.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Aviso tipo fijo */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#00B494]/35 bg-[#E8F8F4]/70 p-4">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#007A66]" />
              <div className="text-sm leading-relaxed text-[#354B62]">
                <strong className="font-extrabold text-[#040D1A]">
                  ¡El tipo y las mensualidades no cambian!
                </strong>
                <p className="mt-0.5">
                  El tipo de interés y la cuota mensual son fijos durante toda la vida
                  del préstamo. Sin comisión de apertura ni cancelación anticipada.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenApplyWith({ segment, profileId, amount, months, purposeId })
              }
              className="btn-pill btn-pill-navy mt-6 w-full px-6 py-4 text-base"
            >
              <span>Solicitar un préstamo</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* ---------------------- Panel de resultado ---------------------- */}
          <div className="overflow-hidden rounded-[28px] border border-[#F3B72B]/40 bg-white shadow-[0_24px_70px_-42px_rgba(4,13,26,0.45)] lg:sticky lg:top-24">
            <div className="bg-[#F3B72B] px-6 py-4 text-center">
              <p className="font-sans text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#040D1A]">
                Crédito en 24 h — Respuesta inmediata
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-center font-sans text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#70889D]">
                Pago mensual
              </p>
              <div className="mt-2 text-center">
                <span className="tabular-nums font-display text-4xl text-[#040D1A] sm:text-5xl">
                  {months} × {formatCurrencyES(calculation.monthlyPayment)}
                </span>
                <span className="ml-1 font-sans text-sm font-semibold text-[#556B80]">
                  / mes
                </span>
              </div>

              <div className="mt-7 grid grid-cols-3 divide-x divide-[#0A1E35]/10 border-y border-[#0A1E35]/10 py-4 text-center">
                <div className="px-2">
                  <p className="font-sans text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#70889D]">
                    TIN fijo
                  </p>
                  <p className="mt-1 tabular-nums font-display text-2xl text-[#040D1A]">
                    {formatPercentES(calculation.tin)}
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-sans text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#70889D]">
                    TAE
                  </p>
                  <p className="mt-1 tabular-nums font-display text-2xl text-[#040D1A]">
                    {formatPercentES(calculation.tae)}
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-sans text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#70889D]">
                    Tipo de gastos
                  </p>
                  <p className="mt-1 font-display text-2xl text-[#007A66]">Fijos</p>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="font-sans text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#70889D]">
                  ¿Cuánto pagas en total?
                </p>
                <p className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#00B494]">
                  MTIC
                </p>
                <p className="mt-1 tabular-nums font-display text-3xl text-[#040D1A]">
                  {formatCurrencyES(calculation.totalPayment)}
                </p>
              </div>

              <dl className="mt-6 space-y-2.5 border-t border-[#0A1E35]/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#556B80]">Importe solicitado</dt>
                  <dd className="tabular-nums font-bold text-[#040D1A]">
                    {formatCurrencyES(amount, 0)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#556B80]">Intereses totales</dt>
                  <dd className="tabular-nums font-bold text-[#040D1A]">
                    {formatCurrencyES(calculation.totalInterest)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#556B80]">Comisión de apertura</dt>
                  <dd className="tabular-nums font-bold text-[#007A66]">0,00 €</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#556B80]">Cancelación anticipada</dt>
                  <dd className="tabular-nums font-bold text-[#007A66]">0,00 %</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F3EFE8] p-3.5 text-xs leading-relaxed text-[#556B80]">
                <Percent className="mt-0.5 h-4 w-4 shrink-0 text-[#007A66]" />
                <p>
                  Simulación orientativa calculada sobre una amortización mensual
                  constante. La oferta definitiva depende del estudio de tu expediente.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenAmortization(
                    amount,
                    months,
                    tin,
                    `${config.label} · ${activePurpose.label}`
                  )
                }
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0A1E35]/15 bg-white px-5 py-3 text-xs font-extrabold text-[#040D1A] transition-colors hover:bg-[#F3EFE8] cursor-pointer"
              >
                <Table2 className="h-4 w-4 text-[#007A66]" />
                Ver cuadro de amortización completo
              </button>

              {/* Guardar simulación por correo */}
              <div className="mt-5 rounded-2xl border border-[#0A1E35]/10 bg-[#FAF7F2] p-5">
                {emailSent ? (
                  <div className="flex items-start gap-2.5 text-sm text-[#007A66]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                    <p>
                      Simulación preparada para <strong>{email}</strong>:{' '}
                      {formatCurrencyES(calculation.monthlyPayment)}/mes durante{' '}
                      {months} meses.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEmail}>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="editorial-email"
                        className="inline-flex items-center gap-2 font-sans text-sm font-extrabold text-[#040D1A]"
                      >
                        <Mail className="h-4 w-4 text-[#007A66]" />
                        Guardar la simulación por correo
                      </label>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <input
                        id="editorial-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        className="min-w-0 flex-1 rounded-xl border border-[#0A1E35]/12 bg-white px-4 py-2.5 text-sm text-[#040D1A] placeholder:text-[#9BB0C2] focus:border-[#00B494] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#00B494] px-5 py-2.5 text-sm font-extrabold text-[#040D1A] transition-colors hover:bg-[#009278] cursor-pointer"
                      >
                        Enviar
                      </button>
                    </div>
                    <p className="mt-2.5 text-xs text-[#70889D]">
                      Recibe el detalle de esta simulación en tu correo.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
