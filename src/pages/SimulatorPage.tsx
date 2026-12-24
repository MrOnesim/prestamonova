import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Briefcase,
  Table2,
  Download,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  LOAN_PURPOSES,
  LoanProfileId,
  LoanPurposeOption,
  LoanSegment,
  SEGMENT_CONFIG,
  calculateLoanSummary,
  generateAmortizationSchedule,
  formatCurrencyES,
  formatIntegerES,
  formatPercentES,
  getEffectiveTin,
  CONTACT,
} from '../data/loanData';
import { PURPOSE_ICONS } from '../components/HeroSimulator';
import { WhatsappIcon } from '../components/LoanApplicationModal';

interface SimulatorPageProps {
  onOpenApply: () => void;
}

export const SimulatorPage: React.FC<SimulatorPageProps> = ({ onOpenApply }) => {
  const [segment, setSegment] = useState<LoanSegment>('personal');
  const [profileId, setProfileId] = useState<LoanProfileId>('estandar');

  const config = SEGMENT_CONFIG[segment];
  const purposes = LOAN_PURPOSES.filter((p) => p.segment === segment);

  const [selectedPurpose, setSelectedPurpose] = useState<LoanPurposeOption>(
    purposes[0]
  );
  const [amount, setAmount] = useState<number>(15000);
  const [months, setMonths] = useState<number>(48);
  const [showTable, setShowTable] = useState<boolean>(false);

  const effectiveTin = getEffectiveTin(selectedPurpose, profileId);
  const calc = calculateLoanSummary(amount, months, effectiveTin);
  const schedule = generateAmortizationSchedule(amount, months, effectiveTin);

  const amountProgress =
    ((amount - config.minAmount) / (config.maxAmount - config.minAmount)) * 100;
  const monthProgress =
    ((months - config.minMonths) / (config.maxMonths - config.minMonths)) * 100;

  const handleSegmentSwitch = (seg: LoanSegment) => {
    setSegment(seg);
    const newPurposes = LOAN_PURPOSES.filter((p) => p.segment === seg);
    setSelectedPurpose(newPurposes[0]);
    const newConfig = SEGMENT_CONFIG[seg];
    setAmount(newConfig.defaultAmount);
    setMonths(newConfig.defaultMonths);
    setProfileId('estandar');
  };

  const handleDownloadCsv = () => {
    const headers = [
      'Mes',
      'Cuota Mensual (EUR)',
      'Capital Amortizado (EUR)',
      'Intereses (EUR)',
      'Capital Pendiente (EUR)',
    ];
    const lines = schedule.map((r) =>
      [
        r.month,
        r.payment.toFixed(2),
        r.principal.toFixed(2),
        r.interest.toFixed(2),
        r.remainingBalance.toFixed(2),
      ].join(';')
    );
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(';'), ...lines].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `cuadro-amortizacion-${amount}EUR-${months}meses.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWhatsappShare = () => {
    const lines = [
      `*SIMULACIÓN DE CUOTA - PRESTAMO NOVA*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `🏢 *Modalidad:* ${segment === 'empresa' ? 'Préstamo Empresa' : 'Préstamo Personal'}`,
      `🎯 *Finalidad:* ${selectedPurpose.label}`,
      `💰 *Importe:* ${formatCurrencyES(amount, 0)}`,
      `⏱️ *Plazo:* ${months} meses`,
      `💳 *Cuota Fija:* ${formatCurrencyES(calc.monthlyPayment)}/mes`,
      `📈 *TIN:* ${formatPercentES(calc.tin)} | *TAE:* ${formatPercentES(calc.tae)}`,
      `💶 *Total a Devolver:* ${formatCurrencyES(calc.totalPayment)}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `_Hola, he realizado esta simulación en su calculadora y deseo consultar la tramitación._`,
    ];
    window.open(
      `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank'
    );
  };

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <nav className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-2">
            <Link to="/" className="hover:text-blue-700 transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">Simulador de Cuotas</span>
          </nav>

          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
            Calculadora Financiera
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A2540]">
            Simulador de Cuotas y Cuadro de Amortización
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Calcula la cuota mensual exacta de tu préstamo personal (hasta 50.000 €) o
            corporativo (hasta 1.500.000 €) con sistema de amortización francés.
          </p>

          {/* Segment Tabs */}
          <div className="pt-2 inline-flex rounded-2xl bg-slate-200/80 p-1.5">
            <button
              type="button"
              onClick={() => handleSegmentSwitch('personal')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                segment === 'personal'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="h-4 w-4" />
              <span>Préstamo Personal (hasta 50k €)</span>
            </button>
            <button
              type="button"
              onClick={() => handleSegmentSwitch('empresa')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                segment === 'empresa'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>Préstamo Empresa (hasta 1,5M €)</span>
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Objetivo del Financiamiento
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {purposes.map((p) => {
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

            {/* Amount */}
            <div>
              <div className="flex items-end justify-between gap-3 mb-2">
                <label className="text-sm font-bold text-[#0A2540]">
                  Importe del Préstamo (€)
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
                {config.amountTicks.map((tick) => (
                  <span key={tick}>{formatIntegerES(tick)} €</span>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <div className="flex items-end justify-between gap-3 mb-2">
                <label className="text-sm font-bold text-[#0A2540]">
                  Plazo de Devolución (meses)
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
                {config.monthTicks.map((tick) => (
                  <span key={tick}>{tick} meses</span>
                ))}
              </div>
            </div>

            {/* Profile */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Categoría de Solicitante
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

          {/* Results Box */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#040D1A] to-[#0A1E35] p-6 sm:p-8 text-white shadow-xl space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-sky-300 font-bold">
                Cuota Mensual Constante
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
                <span className="block text-[11px] text-slate-300">Apertura</span>
                <strong className="text-sm font-extrabold text-emerald-400">
                  0,00 €
                </strong>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-200">
              <div className="flex justify-between">
                <span>Capital solicitado:</span>
                <strong className="text-white tabular-nums">
                  {formatCurrencyES(amount, 0)}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Plazo:</span>
                <strong className="text-white tabular-nums">{months} meses</strong>
              </div>
              <div className="flex justify-between">
                <span>Total intereses generados:</span>
                <strong className="text-white tabular-nums">
                  {formatCurrencyES(calc.totalInterest)}
                </strong>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold text-white text-sm">
                <span>Importe total adeudado:</span>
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
                <span>Solicitar Préstamo Ahora</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleWhatsappShare}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 px-4 text-xs font-extrabold text-[#07192B] hover:bg-[#20bd5a] transition-all cursor-pointer"
              >
                <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                <span>Consultar esta cuota por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => setShowTable(!showTable)}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Table2 className="h-3.5 w-3.5" />
                <span>{showTable ? 'Ocultar cuadro' : 'Ver cuadro de amortización'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Amortization Schedule Table (Integrated) */}
        {showTable && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0A2540]">
                  Cuadro de Amortización Mensual
                </h3>
                <p className="text-xs text-slate-500">
                  Desglose cuota a cuota (Capital + Intereses) según sistema francés.
                </p>
              </div>

              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4 text-blue-700" />
                <span>Exportar CSV</span>
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto">
              <table className="w-full text-left text-xs tabular-nums border-collapse">
                <thead className="sticky top-0 bg-slate-100 text-slate-600 font-bold uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Mes</th>
                    <th className="py-2.5 px-3 text-right">Cuota</th>
                    <th className="py-2.5 px-3 text-right">Capital</th>
                    <th className="py-2.5 px-3 text-right">Intereses</th>
                    <th className="py-2.5 px-3 text-right">Saldo Pendiente</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {schedule.map((row) => (
                    <tr key={row.month} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-semibold text-[#0A2540]">
                        Mes {row.month}
                      </td>
                      <td className="py-2 px-3 text-right font-medium">
                        {formatCurrencyES(row.payment)}
                      </td>
                      <td className="py-2 px-3 text-right text-emerald-700 font-medium">
                        {formatCurrencyES(row.principal)}
                      </td>
                      <td className="py-2 px-3 text-right text-slate-500">
                        {formatCurrencyES(row.interest)}
                      </td>
                      <td className="py-2 px-3 text-right font-semibold text-slate-900">
                        {formatCurrencyES(row.remainingBalance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Legal Disclaimer */}
        <div className="rounded-xl bg-blue-50/60 border border-blue-200 p-4 text-xs text-slate-600 flex items-start gap-2.5">
          <Info className="h-4 w-4 text-blue-700 shrink-0 mt-0.5" />
          <p>
            Simulación orientativa calculada sobre un sistema de amortización francés a
            tipo fijo. La aprobación definitiva y los tipos aplicables dependerán del
            análisis de solvencia de la solicitud conforme a la Ley 16/2011 de Contratos de
            Crédito al Consumo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SimulatorPage;
