import React, { useState } from 'react';
import {
  X,
  Download,
  ArrowRight,
  Search,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import {
  CONTACT,
  LoanApplicationRecord,
  DEMO_APPLICATION,
  calculateLoanSummary,
  generateAmortizationSchedule,
  formatCurrencyES,
  formatPercentES,
} from '../data/loanData';
import { LegalDocType } from './TestimonialsFaqContact';

/* 1. AMORTIZATION SCHEDULE MODAL */
interface AmortizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  months: number;
  tin: number;
  purposeLabel: string;
  onApplyFromSchedule: () => void;
}

export const AmortizationModal: React.FC<AmortizationModalProps> = ({
  isOpen,
  onClose,
  amount,
  months,
  tin,
  purposeLabel,
  onApplyFromSchedule,
}) => {
  if (!isOpen) return null;

  const summary = calculateLoanSummary(amount, months, tin);
  const schedule = generateAmortizationSchedule(amount, months, tin);
  const principalRatio = (amount / summary.totalPayment) * 100;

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
    link.setAttribute('download', `cuadro-amortizacion-prestamonova-${amount}EUR.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between bg-[#0B1F3A] px-5 py-4 text-white sm:px-7">
          <div>
            <span className="text-xs font-semibold text-emerald-400">
              Sistema de amortización francés · Cuota constante
            </span>
            <h3 className="font-display text-lg font-bold">
              Cuadro de Amortización — {purposeLabel}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary Bar */}
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-7 space-y-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
            <div>
              <span className="text-slate-500 block">Importe solicitado</span>
              <strong className="font-display tabular-nums text-base text-[#0B1F3A]">
                {formatCurrencyES(amount, 0)}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">Cuota mensual ({months} m)</span>
              <strong className="font-display tabular-nums text-base text-blue-700">
                {formatCurrencyES(summary.monthlyPayment)}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">TIN / TAE</span>
              <strong className="font-display tabular-nums text-base text-[#0B1F3A]">
                {formatPercentES(summary.tin)} / {formatPercentES(summary.tae)}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">Total intereses</span>
              <strong className="font-display tabular-nums text-base text-[#0B1F3A]">
                {formatCurrencyES(summary.totalInterest)}
              </strong>
            </div>
          </div>

          {/* Visual Principal vs Interest Bar */}
          <div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-amber-300 flex">
              <div
                className="h-full bg-blue-700"
                style={{ width: `${principalRatio}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-600 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-700" />
                Capital principal: {principalRatio.toFixed(1).replace('.', ',')}% (
                {formatCurrencyES(amount, 0)})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Intereses totales: {(100 - principalRatio).toFixed(1).replace('.', ',')}% (
                {formatCurrencyES(summary.totalInterest)})
              </span>
            </div>
          </div>
        </div>

        {/* Scrollable Table */}
        <div className="flex-1 overflow-y-auto px-5 py-3 sm:px-7">
          <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
            <thead className="sticky top-0 bg-white border-b border-slate-200 text-slate-500 text-xs uppercase">
              <tr>
                <th className="py-2.5 pr-3 font-semibold">Mes</th>
                <th className="py-2.5 px-3 font-semibold text-right">Cuota</th>
                <th className="py-2.5 px-3 font-semibold text-right">Capital</th>
                <th className="py-2.5 px-3 font-semibold text-right">Intereses</th>
                <th className="py-2.5 pl-3 font-semibold text-right">Saldo Pendiente</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {schedule.map((row) => (
                <tr key={row.month} className="hover:bg-slate-50/80">
                  <td className="py-2 pr-3 font-semibold text-slate-900">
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
                  <td className="py-2 pl-3 text-right font-semibold text-slate-900">
                    {formatCurrencyES(row.remainingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Download className="h-4 w-4 text-blue-700" />
            <span>Descargar CSV</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onApplyFromSchedule();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
          >
            <span>Solicitar este préstamo ahora</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* 2. APPLICATION TRACKER MODAL ("MI SOLICITUD") */
interface ApplicationTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedApplications: LoanApplicationRecord[];
  onStartNewApplication: () => void;
}

export const ApplicationTrackerModal: React.FC<ApplicationTrackerModalProps> = ({
  isOpen,
  onClose,
  savedApplications,
  onStartNewApplication,
}) => {
  const [queryRef, setQueryRef] = useState('');
  const [selectedRecord, setSelectedRecord] =
    useState<LoanApplicationRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      if (savedApplications.length > 0) {
        setSelectedRecord(savedApplications[0]);
        setQueryRef(savedApplications[0].reference);
        setNotFound(false);
      } else {
        setSelectedRecord(null);
        setQueryRef('');
        setNotFound(false);
      }
    }
  }, [isOpen, savedApplications]);

  if (!isOpen) return null;

  const allRecords = [DEMO_APPLICATION, ...savedApplications];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = queryRef.trim().toUpperCase();
    const match = allRecords.find(
      (r) => r.reference.toUpperCase() === normalized
    );
    if (match) {
      setSelectedRecord(match);
      setNotFound(false);
    } else {
      setSelectedRecord(null);
      setNotFound(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between bg-[#0B1F3A] px-5 py-4 text-white sm:px-6">
          <div>
            <span className="text-xs font-semibold text-emerald-400">
              Área Cliente · Consulta en Tiempo Real
            </span>
            <h3 className="font-display text-lg font-bold">
              Seguimiento de mi expediente
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto p-5 sm:p-6 space-y-5">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={queryRef}
              onChange={(e) => setQueryRef(e.target.value)}
              placeholder="Introduce tu Nº de expediente (ej. PN-2026-40812)"
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm uppercase text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>Buscar</span>
            </button>
          </form>

          {/* Quick pills for saved or demo expedition */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500">Acceso rápido:</span>
            {savedApplications.map((app) => (
              <button
                key={app.reference}
                type="button"
                onClick={() => {
                  setQueryRef(app.reference);
                  setSelectedRecord(app);
                  setNotFound(false);
                }}
                className="rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100 cursor-pointer"
              >
                {app.reference} (Reciente)
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setQueryRef(DEMO_APPLICATION.reference);
                setSelectedRecord(DEMO_APPLICATION);
                setNotFound(false);
              }}
              className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              Demo: {DEMO_APPLICATION.reference}
            </button>
          </div>

          {notFound && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              No hemos encontrado ningún expediente con ese código. Verifica el formato{' '}
              <strong>PN-2026-XXXXX</strong> o prueba el expediente de demostración{' '}
              <strong>PN-2026-40812</strong>.
            </div>
          )}

          {selectedRecord ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-xs text-slate-500 block">
                    Expediente {selectedRecord.createdAt}
                  </span>
                  <span className="font-display tabular-nums text-lg font-extrabold text-[#0B1F3A]">
                    {selectedRecord.reference}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  {selectedRecord.status === 'preaprobado'
                    ? 'Pre-Aprobado · En Revisión Final (< 24h)'
                    : 'En Estudio de Solvencia (< 24h)'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 block">Titular</span>
                  <strong className="text-slate-900">
                    {selectedRecord.applicantName}
                    {selectedRecord.companyName
                      ? ` · ${selectedRecord.companyName}`
                      : ''}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Producto</span>
                  <strong className="text-slate-900">
                    {selectedRecord.purposeLabel}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Importe / Plazo</span>
                  <strong className="text-slate-900 tabular-nums">
                    {formatCurrencyES(selectedRecord.amount, 0)} ·{' '}
                    {selectedRecord.months} meses
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Cuota fija estimada</span>
                  <strong className="text-blue-700 tabular-nums">
                    {formatCurrencyES(selectedRecord.monthlyPayment)} / mes
                  </strong>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <div className="flex items-start gap-3 text-xs">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">
                      1. Solicitud online registrada correctamente
                    </strong>
                    <span className="text-slate-500">
                      Datos recibidos mediante canal cifrado SSL.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">
                      2. Análisis automático sin necesidad de aval
                    </strong>
                    <span className="text-slate-500">
                      Capacidad de pago evaluada según ingresos declarados.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <Clock className="h-4 w-4 shrink-0 text-blue-600 mt-0.5" />
                  <div>
                    <strong className="text-blue-800 block">
                      3. Confirmación definitiva por asesor (Plazo &lt; 24 horas)
                    </strong>
                    <span className="text-slate-500">
                      Te enviaremos el contrato e INE a {selectedRecord.email}.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            !notFound && (
              <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  Aún no has enviado ninguna solicitud desde este navegador.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartNewApplication();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-800 cursor-pointer"
                >
                  <span>Solicitar mi préstamo en 5 minutos</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

/* 3. LEGAL DOCUMENTATION MODAL */
interface LegalModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  if (!docType) return null;

  const contentMap: Record<
    LegalDocType,
    { title: string; subtitle: string; paragraphs: string[] }
  > = {
    aviso: {
      title: 'Aviso Legal',
      subtitle: 'Identificación del titular exigida por la LSSI-CE (Ley 34/2002)',
      paragraphs: [
        `Titular del sitio web: Prestamo Nova. Correo electrónico de contacto: ${CONTACT.email} · Teléfono: ${CONTACT.phone}.`,
        'Datos identificativos pendientes de completar: razón social, NIF, domicilio social y datos registrales.',
        'Objeto del portal: Prestamo Nova facilita información, simulación y tramitación online de préstamos personales (de 1.000 € a 50.000 €) y de financiación empresarial para autónomos, pymes y sociedades (de 25.000 € a 1.500.000 €), dirigidos a mayores de edad y a empresas con actividad en España.',
        'Propiedad intelectual: Todos los contenidos, calculadoras financieras, textos, marcas y diseños gráficos presentes en Prestamo Nova están protegidos por la legislación española y europea vigente.',
      ],
    },
    privacidad: {
      title: 'Política de Privacidad (RGPD)',
      subtitle: 'Reglamento (UE) 2016/679 y LOPDGDD 3/2018',
      paragraphs: [
        'Responsable del tratamiento: Prestamo Nova tratará tus datos personales con la máxima confidencialidad y únicamente con la finalidad de gestionar tu simulación, evaluar tu capacidad crediticia y tramitar tu contrato de préstamo personal.',
        'Seguridad técnica: Todas las comunicaciones entre tu navegador y nuestros servidores se realizan bajo cifrado TLS 1.3 / SSL de 256 bits. Nunca solicitamos claves de firma bancaria ni pagos por adelantado.',
        `Derechos del interesado: Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${CONTACT.email}.`,
      ],
    },
    terminos: {
      title: 'Condiciones Generales e Información Precontractual (INE)',
      subtitle: 'Ley 16/2011, de 24 de junio, de Contratos de Crédito al Consumo',
      paragraphs: [
        'Importes y plazos: Línea Personal, de 1.000 € a 50.000 € en cuotas mensuales constantes de 12 a 84 meses (TIN fijo desde 5,10% hasta 13,90% y TAE hasta 14,95%). Línea Empresa y Profesionales: de 25.000 € a 1.500.000 €, con plazos de 12 a 120 meses, TIN preferente desde 3,65% hasta 9,50%, TAE hasta 11,20% y carencia inicial opcional de hasta 6 meses.',
        'Sin letra pequeña ni avales: Comisión de estudio: 0,00 %. Comisión de apertura: 0,00 %. Cancelación anticipada total o parcial: sin penalizaciones (0,00 %), conforme a nuestras condiciones transparentes al consumidor.',
        'Derecho de desistimiento: Conforme al artículo 28 de la Ley 16/2011, dispones de un plazo de 14 días naturales desde la firma del contrato para desistir del préstamo sin necesidad de indicar los motivos y sin penalización alguna.',
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      subtitle: 'Transparencia sobre almacenamiento local técnico',
      paragraphs: [
        'Cookies técnicas estrictamente necesarias: Este sitio web utiliza únicamente almacenamiento local técnico (localStorage) en tu propio dispositivo para conservar temporalmente el número de expediente de las solicitudes que decidas enviar durante tu sesión.',
        'Sin rastreo publicitario invasivo: No cedemos perfiles de navegación a redes publicitarias de terceros. Puedes borrar en cualquier momento los datos locales desde la configuración de tu navegador.',
      ],
    },
  };

  const current = contentMap[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between bg-[#0B1F3A] px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-emerald-400" />
            <div>
              <h3 className="font-display text-lg font-bold">{current.title}</h3>
              <p className="text-xs text-slate-300">{current.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm leading-relaxed text-slate-600">
          {current.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              Prestamo Nova
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#0B1F3A] px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
