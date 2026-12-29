import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  RefreshCw,
  Download,
  LogOut,
  FileText,
  Inbox,
  Clock,
  CheckCircle2,
  XCircle,
  Paperclip,
  Search,
  ChevronDown,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  User,
  Briefcase,
  ShieldAlert,
} from 'lucide-react';
import { PrestamoNovaLogo } from '../components/Navbar';
import { formatCurrencyES, formatPercentES } from '../data/loanData';
import {
  AdminSubmission,
  AdminStatus,
  AdminStats,
  buildAdminWhatsAppReply,
  clearAllSubmissions,
  computeStats,
  deleteSubmission,
  migrateLocalSubmissionsOnce,
  exportSubmissionsCsv,
  formatAdminDate,
  getSubmissions,
  getStatusMeta,
  hasAdminSession,
  forgetAdminSession,
  rememberAdminSession,
  updateSubmission,
  verifyPasscode,
} from '../data/submissionsStore';

const STATUS_FILTERS: { id: 'all' | AdminStatus; label: string }[] = [
  { id: 'all', label: 'Todos los estados' },
  { id: 'recibida', label: 'Recibidas' },
  { id: 'en_estudio', label: 'En estudio' },
  { id: 'aprobada', label: 'Aprobadas' },
  { id: 'rechazada', label: 'Rechazadas' },
];

/* ============================ LOGIN SCREEN ============================ */

const LoginScreen: React.FC<{ onAuthorized: () => void }> = ({
  onAuthorized,
}) => {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!code.trim()) {
      setError('Introduce el código de administrador.');
      return;
    }
    setChecking(true);
    // Pequeño retardo para evitar ataques de fuerza bruta inmediatos
    window.setTimeout(() => {
      if (verifyPasscode(code)) {
        if (remember) {
          rememberAdminSession();
        }
        onAuthorized();
      } else {
        setError('Código incorrecto. Vuelve a intentarlo.');
        setCode('');
      }
      setChecking(false);
    }, 500);
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-100 px-4 py-14">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
        <div className="flex flex-col items-center text-center">
          <PrestamoNovaLogo darkText size="md" />
          <span className="mt-4 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            Área de Administración
          </span>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-[#0A2540]">
            Espacio Admin
          </h1>
          <p className="mt-1.5 text-xs text-slate-500">
            Acceso privado a los formularios enviados por los clientes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="admin-code"
              className="mb-1.5 block text-xs font-bold text-slate-600"
            >
              Código secreto de acceso
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="admin-code"
                type={showCode ? 'text' : 'password'}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                autoComplete="off"
                placeholder="••••••••••"
                className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-11 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label={showCode ? 'Ocultar código' : 'Mostrar código'}
              >
                {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            <span>Mantener la sesión abierta en este dispositivo</span>
          </label>

          <button
            type="submit"
            disabled={checking}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-blue-800 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {checking ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verificando...</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                <span>Acceder al espacio admin</span>
              </>
            )}
          </button>
        </form>

        <Link
          to="/"
          className="mt-6 block text-center text-xs font-semibold text-slate-500 hover:text-blue-700 transition-colors"
        >
          ← Volver al sitio web
        </Link>
      </div>
    </div>
  );
};

/* ============================ DETAIL MODAL ============================ */

interface DetailModalProps {
  submission: AdminSubmission;
  onClose: () => void;
  onStatusChange: (id: string, status: AdminStatus) => void;
  onNotesSave: (id: string, notes: string) => void;
  onDelete: (id: string) => void;
}

const DetailModal: React.FC<DetailModalProps> = ({
  submission,
  onClose,
  onStatusChange,
  onNotesSave,
  onDelete,
}) => {
  const [notes, setNotes] = useState(submission.adminNotes);
  const [savedNotes, setSavedNotes] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  // Lightbox : agrandit une pièce jointe image sans quitter la page
  const [zoomedDoc, setZoomedDoc] = useState<{ name: string; dataUrl: string } | null>(null);
  const isBusiness = submission.segment === 'empresa';
  const meta = getStatusMeta(submission.status);

  const copyReply = () => {
    navigator.clipboard?.writeText(buildAdminWhatsAppReply(submission));
    setCopiedText(true);
    window.setTimeout(() => setCopiedText(false), 2200);
  };

  // Télécharge un document stocké en data:URL via un blob — méthode fiable
  // dans tous les navigateurs (certains bloquent les liens data:).
  const downloadDataUrl = (dataUrl: string, fileName: string) => {
    fetch(dataUrl)
      .then((r) => r.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      })
      .catch(() => {
        // En dernier recours, ouverture directe
        window.open(dataUrl, '_blank');
      });
  };

  const row = (label: string, value: React.ReactNode) => (
    <div className="flex flex-col gap-0.5 border-b border-slate-100 py-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </span>
      <span className="text-right text-xs font-semibold text-slate-800">{value}</span>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 bg-[#0A2540] px-5 py-4 text-white sm:px-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs font-extrabold text-emerald-300">
                {submission.reference}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.badge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                {meta.label}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold">
              {submission.firstName} {submission.lastName}
              {isBusiness ? ` · ${submission.companyName}` : ''}
            </h3>
            <p className="text-xs text-slate-300">
              Recibida el {formatAdminDate(submission.createdAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Cerrar expediente"
          >
            <XCircle className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Status switcher */}
          <div>
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Cambiar estado del expediente
            </span>
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.filter((f) => f.id !== 'all').map((f) => {
                const active = submission.status === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onStatusChange(submission.id, f.id as AdminStatus)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-blue-700 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Financial data */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h4 className="font-display text-sm font-extrabold text-[#0A2540]">
              Datos financieros
            </h4>
            <div className="mt-2">
              {row('Línea', isBusiness ? 'Préstamo Empresa' : 'Préstamo Personal')}
              {row('Perfil', submission.profileLabel)}
              {row('Finalidad', submission.purposeLabel)}
              {row('Importe solicitado', formatCurrencyES(submission.amount, 0))}
              {row('Plazo', `${submission.months} meses`)}
              {row(
                'Cuota mensual fija',
                formatCurrencyES(submission.monthlyPayment)
              )}
              {row(
                'Tipo',
                `TIN ${formatPercentES(submission.tin)} (TAE ${formatPercentES(submission.tae)})`
              )}
              {row('Total a devolver', formatCurrencyES(submission.totalPayment))}
              {row('Comisión de apertura', '0,00 €')}
            </div>
          </div>

          {/* Applicant data */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h4 className="font-display text-sm font-extrabold text-[#0A2540]">
              Datos del solicitante
            </h4>
            <div className="mt-2">
              {row('Nombre', `${submission.firstName} ${submission.lastName}`)}
              {isBusiness && submission.companyName
                ? row('Razón social', submission.companyName)
                : null}
              {row('Email', submission.email)}
              {row('Teléfono', submission.phone)}
              {submission.birth ? row('Nacimiento', submission.birth) : null}
              {row('Ubicación', `${submission.city}, ${submission.country}`)}
              {row('Situación', submission.employmentStatus)}
              {row(
                'Ingresos netos',
                `${formatCurrencyES(submission.monthlyIncome, 0)} / mes`
              )}
              {submission.monthlyCharges !== undefined
                ? row(
                    'Cargas mensuales',
                    `${formatCurrencyES(submission.monthlyCharges, 0)} / mes`
                  )
                : null}
              {!isBusiness && submission.housing
                ? row('Vivienda', submission.housing)
                : null}
              {isBusiness && submission.legalForm
                ? row('Forma jurídica', submission.legalForm)
                : null}
              {isBusiness && submission.seniority
                ? row('Antigüedad', submission.seniority)
                : null}
              {isBusiness && submission.annualTurnover
                ? row(
                    'Facturación anual',
                    formatCurrencyES(submission.annualTurnover, 0)
                  )
                : null}
              {submission.iban ? row('IBAN', submission.iban) : null}
              {submission.comments
                ? row('Comentarios', submission.comments)
                : null}
              {row(
                'Acepta comunicaciones',
                submission.marketing ? 'Sí' : 'No'
              )}
            </div>
          </div>

          {/* Documents */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h4 className="font-display text-sm font-extrabold text-[#0A2540]">
              Documentación declarada
            </h4>
            {submission.documents.length === 0 ? (
              <p className="mt-2 text-xs text-slate-400">
                Ningún documento adjuntado en el formulario.
              </p>
            ) : (
              <ul className="mt-2.5 space-y-2">
                {submission.documents.map((d) => {
                  const hasFile = Boolean(d.dataUrl);
                  const isImage = hasFile && d.type?.startsWith('image/');
                  return (
                    <li key={d.kind} className="space-y-2">
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-xs">
                        <span className="flex items-center gap-2 truncate font-semibold text-emerald-900">
                          <Paperclip className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{d.kindLabel}: {d.fileName}</span>
                        </span>
                        <span className="shrink-0 text-[10px] font-bold uppercase text-emerald-700">
                          {hasFile ? 'Disponible' : 'Pendiente de recibir'}
                        </span>
                      </div>
                      {isImage && d.dataUrl && (
                        <div className="flex items-center justify-center">
                          <button
                            type="button"
                            onClick={() =>
                              setZoomedDoc({ name: d.fileName, dataUrl: d.dataUrl as string })
                            }
                            className="group relative inline-block max-w-full overflow-hidden rounded-lg border border-emerald-200 bg-white p-1 shadow-sm cursor-zoom-in"
                            title="Cliquez pour agrandir"
                          >
                            <img
                              src={d.dataUrl}
                              alt={d.fileName}
                              className="max-h-48 max-w-full rounded-md object-contain transition-transform group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-1.5 right-1.5 rounded bg-slate-900/70 px-1.5 py-0.5 text-[10px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
                              Agrandir
                            </span>
                          </button>
                        </div>
                      )}
                      {!isImage && d.dataUrl && (
                        <button
                          type="button"
                          onClick={() => downloadDataUrl(d.dataUrl as string, d.fileName)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Descargar {d.fileName}</span>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              {submission.documents.some((d) => d.dataUrl)
                ? 'Haz clic en la imagen para verla en grande, o descarga los PDF con el botón correspondiente. Los archivos se guardan de forma segura junto a la solicitud.'
                : 'El cliente aún no ha adjuntado archivos. Solicítale los documentos por WhatsApp o e-mail.'}
            </p>
          </div>

          {/* Admin notes */}
          <div>
            <label
              htmlFor="admin-notes"
              className="mb-1.5 block text-xs font-bold text-slate-600"
            >
              Notas internas del administrador
            </label>
            <textarea
              id="admin-notes"
              rows={3}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSavedNotes(false);
              }}
              placeholder="Observaciones sobre el expediente, justificantes verificados, seguimiento..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-[11px] text-emerald-700 font-semibold">
                {savedNotes ? 'Notas guardadas' : ''}
              </span>
              <button
                type="button"
                onClick={() => {
                  onNotesSave(submission.id, notes);
                  setSavedNotes(true);
                  window.setTimeout(() => setSavedNotes(false), 2200);
                }}
                className="rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer"
              >
                Guardar nota
              </button>
            </div>
          </div>

          {/* WhatsApp text preview */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <h4 className="font-display text-sm font-extrabold text-[#0D632F]">
                Mensaje WhatsApp recibido del cliente
              </h4>
              <button
                type="button"
                onClick={copyReply}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
              >
                {copiedText ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar respuesta</span>
                  </>
                )}
              </button>
            </div>
            <pre className="mt-2.5 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-xl bg-white p-3 text-[11px] leading-relaxed text-slate-700 ring-1 ring-emerald-100">
              {submission.whatsappText}
            </pre>
            <a
              href={submission.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Abrir conversación WhatsApp con el cliente</span>
            </a>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-7">
          <a
            href={`mailto:${submission.email}?subject=${encodeURIComponent(
              `Prestamo Nova — Tu expediente ${submission.reference}`
            )}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <span>Contactar por e-mail</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onDelete(submission.id);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Cerrar y eliminar expediente</span>
          </button>
        </div>
      </div>

      {/* Lightbox : visionneuse plein écran des pièces jointes image */}
      {zoomedDoc && (
        <div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setZoomedDoc(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="text-xs font-bold text-white">
              {zoomedDoc.name}
            </span>
            <button
              type="button"
              onClick={() => setZoomedDoc(null)}
              className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
            >
              Fermer ✕
            </button>
          </div>
          <img
            src={zoomedDoc.dataUrl}
            alt={zoomedDoc.name}
            className="max-h-[82vh] max-w-full rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

/* ============================== ADMIN PAGE ============================== */

export const AdminPage: React.FC = () => {
  const [authorized, setAuthorized] = useState<boolean>(() => hasAdminSession());
  const [submissions, setSubmissions] = useState<AdminSubmission[]>([]);
  const [loading, setLoading] = useState(false);

  const [statusFilter, setStatusFilter] = useState<'all' | AdminStatus>('all');
  const [segmentFilter, setSegmentFilter] = useState<'all' | 'personal' | 'empresa'>(
    'all'
  );
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const [loadError, setLoadError] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const list = await getSubmissions();
      setSubmissions(list);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : 'No se pudo cargar las solicitudes'
      );
    } finally {
      window.setTimeout(() => setLoading(false), 250);
    }
  };

  useEffect(() => {
    if (!authorized) return;
    // Migra (una sola vez) cualquier solicitud antigua guardada en localStorage
    void migrateLocalSubmissionsOnce()
      .catch(() => 0)
      .finally(() => void refresh());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authorized]);

  // Debounce search
  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(search), 180);
    return () => window.clearTimeout(t);
  }, [search]);

  const stats: AdminStats = useMemo(() => computeStats(submissions), [submissions]);

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      const matchesStatus =
        statusFilter === 'all' || s.status === statusFilter;
      const matchesSegment =
        segmentFilter === 'all' || s.segment === segmentFilter;
      const q = debouncedSearch.trim().toLowerCase();
      const matchesSearch =
        q === '' ||
        s.reference.toLowerCase().includes(q) ||
        `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q) ||
        s.purposeLabel.toLowerCase().includes(q);
      return matchesStatus && matchesSegment && matchesSearch;
    });
  }, [submissions, statusFilter, segmentFilter, debouncedSearch]);

  const selected = useMemo(
    () => submissions.find((s) => s.id === selectedId) ?? null,
    [submissions, selectedId]
  );

  if (!authorized) {
    return <LoginScreen onAuthorized={() => setAuthorized(true)} />;
  }

  const statCards = [
    {
      label: 'Total formularios',
      icon: FileText,
      iconClass: 'text-blue-600',
      value: String(stats.totalAll),
      hint: `Importe: ${formatCurrencyES(stats.totalAmount, 0)}`,
    },
    {
      label: 'Recibidas',
      icon: Inbox,
      iconClass: 'text-sky-500',
      value: String(stats.received),
      hint: 'Por tratar',
    },
    {
      label: 'En estudio',
      icon: Clock,
      iconClass: 'text-amber-500',
      value: String(stats.inReview),
      hint: 'Análisis en curso',
    },
    {
      label: 'Aprobadas',
      icon: CheckCircle2,
      iconClass: 'text-emerald-500',
      value: String(stats.approved),
      hint: `Rechazadas: ${stats.rejected}`,
    },
    {
      label: 'Con documentación',
      icon: Paperclip,
      iconClass: 'text-emerald-600',
      value: String(stats.withDocuments),
      hint: `${stats.personalCount} personal · ${stats.businessCount} empresa`,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5">
              <PrestamoNovaLogo darkText size="md" />
            </Link>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              Administración
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Actualizar</span>
            </button>

            <button
              type="button"
              onClick={() =>
                exportSubmissionsCsv(filtered, 'solicitudes-prestamonova-filtradas.csv')
              }
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exportar CSV</span>
            </button>

            <button
              type="button"
              onClick={() => {
                forgetAdminSession();
                setAuthorized(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Security notice */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Conectado a Neon (Postgres):</strong> esta área muestra las
            solicitudes de todos los visitantes, guardadas de forma centralizada en la
            base de datos. El acceso requiere el código de administrador. Los documentos
            adjuntos se almacenan junto con la solicitud.
          </p>
        </div>

        {loadError && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong>Error al cargar las solicitudes:</strong> {loadError}. Revisa la
              conexión con la base de datos (DATABASE_URL) y vuelve a intentarlo.
            </p>
          </div>
        )}

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                  <span className="truncate">{card.label}</span>
                  <Icon className={`h-4 w-4 shrink-0 ${card.iconClass}`} />
                </div>
                <p className="mt-2 font-display text-2xl font-extrabold text-[#0A2540] tabular-nums">
                  {card.value}
                </p>
                <p className="mt-1 truncate text-xs text-slate-400">{card.hint}</p>
              </div>
            );
          })}
        </section>

        {/* Filters */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por referencia, nombre, e-mail, teléfono o finalidad..."
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {STATUS_FILTERS.map((f) => {
              const active = statusFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}

            <div className="relative ml-auto">
              <select
                value={segmentFilter}
                onChange={(e) =>
                  setSegmentFilter(e.target.value as 'all' | 'personal' | 'empresa')
                }
                aria-label="Filtrar por tipo de préstamo"
                className="appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3.5 pr-9 text-xs font-bold text-slate-700 focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="all">Todos los tipos</option>
                <option value="personal">Préstamo personal</option>
                <option value="empresa">Préstamo empresa</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </section>

        {/* Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
            <h2 className="text-sm font-extrabold text-[#0A2540]">
              Formularios de clientes ({filtered.length})
            </h2>
            {loading && (
              <span className="text-xs font-medium text-slate-400">Cargando...</span>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <FileText className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-bold text-slate-700">
                Ningún expediente encontrado
              </p>
              <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">
                Ajusta los filtros de búsqueda o espera a que un cliente envíe el
                formulario desde el sitio web. Cada envío se registra aquí
                automáticamente.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-100 bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Referencia y fecha</th>
                    <th className="px-5 py-3.5">Cliente</th>
                    <th className="px-5 py-3.5">Financiación</th>
                    <th className="px-5 py-3.5">Documentos</th>
                    <th className="px-5 py-3.5">Estado</th>
                    <th className="px-5 py-3.5 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((s) => {
                    const meta = getStatusMeta(s.status);
                    const isBusiness = s.segment === 'empresa';
                    return (
                      <tr
                        key={s.id}
                        onClick={() => setSelectedId(s.id)}
                        className="cursor-pointer transition hover:bg-blue-50/40"
                      >
                        <td className="px-5 py-4 align-top">
                          <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-extrabold text-blue-700">
                            {s.reference}
                          </span>
                          <p className="mt-1 text-xs text-slate-400">
                            {formatAdminDate(s.createdAt)}
                          </p>
                        </td>

                        <td className="px-5 py-4 align-top">
                          <p className="flex items-center gap-1.5 font-bold text-[#0A2540]">
                            {isBusiness ? (
                              <Briefcase className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            ) : (
                              <User className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                            )}
                            <span className="truncate">
                              {s.firstName} {s.lastName}
                            </span>
                          </p>
                          {isBusiness && s.companyName && (
                            <p className="mt-0.5 truncate text-xs text-slate-500">
                              {s.companyName}
                            </p>
                          )}
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            {s.email}
                          </p>
                          <p className="text-xs text-slate-400">
                            {s.phone} · {s.city}
                          </p>
                        </td>

                        <td className="px-5 py-4 align-top">
                          <p className="font-extrabold tabular-nums text-[#0A2540]">
                            {formatCurrencyES(s.amount, 0)}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                            {s.months} meses ·{' '}
                            {formatCurrencyES(s.monthlyPayment)}/mes
                          </p>
                          <p className="text-xs text-slate-400">
                            {isBusiness ? 'Empresa' : 'Personal'} · {s.purposeLabel}
                          </p>
                        </td>

                        <td className="px-5 py-4 align-top">
                          {s.documents.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                              {s.documents.map((d) => (
                                <span
                                  key={d.kind}
                                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-700"
                                >
                                  <Paperclip className="h-3 w-3" />
                                  {d.kindLabel}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-slate-400">Ninguno</span>
                          )}
                        </td>

                        <td className="px-5 py-4 align-top">
                          <span
                            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.badge}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                            {meta.label}
                          </span>
                          {s.adminNotes && (
                            <p className="mt-1.5 max-w-[180px] truncate text-[11px] italic text-slate-400">
                              Nota: {s.adminNotes}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4 text-right align-top">
                          <span className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 transition-colors">
                            <span>Ver</span>
                            <ExternalLink className="h-3 w-3" />
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Danger zone */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-[#0A2540]">
                Vaciar el registro de solicitudes
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Elimina permanentemente todos los expedientes guardados en la base
                de datos. Exporta el CSV antes si necesitas conservarlos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!confirmClear) {
                  setConfirmClear(true);
                  return;
                }
                clearAllSubmissions()
                  .then(() => {
                    setSubmissions([]);
                    setConfirmClear(false);
                  })
                  .catch((err) =>
                    setLoadError(
                      err instanceof Error
                        ? err.message
                        : 'No se pudo vaciar el registro'
                    )
                  );
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>
                {confirmClear ? 'Confirmar eliminación total' : 'Vaciar registro'}
              </span>
            </button>
          </div>
        </section>
      </main>

      {/* Detail modal */}
      {selected && (
        <DetailModal
          submission={selected}
          onClose={() => setSelectedId(null)}
          onStatusChange={(id, status) => {
            updateSubmission(id, { status })
              .then(refresh)
              .catch((err) =>
                setLoadError(
                  err instanceof Error ? err.message : 'Error al actualizar'
                )
              );
          }}
          onNotesSave={(id, notes) => {
            updateSubmission(id, { adminNotes: notes })
              .then(refresh)
              .catch((err) =>
                setLoadError(
                  err instanceof Error ? err.message : 'Error al actualizar'
                )
              );
          }}
          onDelete={(id) => {
            deleteSubmission(id)
              .then(refresh)
              .catch((err) =>
                setLoadError(
                  err instanceof Error ? err.message : 'Error al eliminar'
                )
              );
          }}
        />
      )}
    </div>
  );
};

export default AdminPage;
