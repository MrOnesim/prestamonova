import {
  FullLoanFormData,
  LoanSegment,
  calculateLoanSummary,
  formatCurrencyES,
  formatPercentES,
  generateLoanWhatsappText,
  generateLoanWhatsappUrl,
} from './loanData';

/* ------------------------------------------------------------------ */
/*  Registro de solicitudes recibidas (almacén local del navegador)   */
/* ------------------------------------------------------------------ */

export type AdminStatus = 'recibida' | 'en_estudio' | 'aprobada' | 'rechazada';

export interface DocumentEntry {
  kind: 'idFront' | 'idBack' | 'incomeProof';
  kindLabel: string;
  fileName: string;
  dataUrl?: string;
  type?: string;
}

export interface AdminSubmission
  extends Omit<FullLoanFormData, 'docs' | 'createdAt'> {
  id: string;
  createdAt: string;
  status: AdminStatus;
  adminNotes: string;
  marketing: boolean;
  documents: DocumentEntry[];
  whatsappUrl: string;
  whatsappText: string;
}

export interface AdminStats {
  totalAll: number;
  received: number;
  inReview: number;
  approved: number;
  rejected: number;
  totalAmount: number;
  withDocuments: number;
  businessCount: number;
  personalCount: number;
}

const STORAGE_KEY = 'prestamonova_admin_submissions_v1';
const SESSION_KEY = 'prestamonova_admin_session_v1';

const STATUS_LABELS: Record<AdminStatus, string> = {
  recibida: 'Recibida',
  en_estudio: 'En estudio',
  aprobada: 'Aprobada',
  rechazada: 'Rechazada',
};

const DOC_LABELS: Record<DocumentEntry['kind'], string> = {
  idFront: 'DNI/NIE Anverso',
  idBack: 'DNI/NIE Reverso',
  incomeProof: 'Justificante de ingresos',
};

/* --------------------------- Acceso admin -------------------------- */

// Código de acceso por defecto. Cámbialo aquí antes de publicar el sitio.
export const ADMIN_PASSCODE = 'prestamonova2026';

export function verifyPasscode(input: string): boolean {
  return input.trim() === ADMIN_PASSCODE;
}

export function rememberAdminSession(): void {
  try {
    localStorage.setItem(SESSION_KEY, 'admin-authorized');
  } catch {
    // Ignorar errores de almacenamiento
  }
}

export function forgetAdminSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignorar errores de almacenamiento
  }
}

export function hasAdminSession(): boolean {
  try {
    return localStorage.getItem(SESSION_KEY) === 'admin-authorized';
  } catch {
    return false;
  }
}

/* ------------------------- Lectura / escritura ---------------------- */

export function getSubmissions(): AdminSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AdminSubmission[]) : [];
  } catch {
    return [];
  }
}

function persistAll(list: AdminSubmission[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignorar errores de almacenamiento
  }
}

export function saveSubmission(data: FullLoanFormData): AdminSubmission {
  const list = getSubmissions();
  const documents: DocumentEntry[] = data.docs
    ? (Object.entries(data.docs) as [DocumentEntry['kind'], string | { name: string; dataUrl: string; type: string }][])
        .filter(([, val]) => Boolean(val))
        .map(([kind, val]) => {
          if (typeof val === 'string') {
            return { kind, kindLabel: DOC_LABELS[kind], fileName: val };
          }
          return {
            kind,
            kindLabel: DOC_LABELS[kind],
            fileName: val.name,
            dataUrl: val.dataUrl,
            type: val.type,
          };
        })
    : [];

  const submission: AdminSubmission = {
    ...data,
    id: `adm_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    documents,
    status: 'recibida',
    adminNotes: '',
    marketing: true,
    whatsappUrl: generateLoanWhatsappUrl(data),
    whatsappText: generateLoanWhatsappText(data),
  };

  persistAll([submission, ...list]);
  return submission;
}

export function updateSubmission(
  id: string,
  patch: Partial<Pick<AdminSubmission, 'status' | 'adminNotes' | 'marketing'>>
): void {
  persistAll(getSubmissions().map((s) => (s.id === id ? { ...s, ...patch } : s)));
}

export function deleteSubmission(id: string): void {
  persistAll(getSubmissions().filter((s) => s.id !== id));
}

export function clearAllSubmissions(): void {
  persistAll([]);
}

/* --------------------------- Estadísticas -------------------------- */

export function computeStats(list: AdminSubmission[]): AdminStats {
  const totalAmount = list.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
  return {
    totalAll: list.length,
    received: list.filter((s) => s.status === 'recibida').length,
    inReview: list.filter((s) => s.status === 'en_estudio').length,
    approved: list.filter((s) => s.status === 'aprobada').length,
    rejected: list.filter((s) => s.status === 'rechazada').length,
    totalAmount,
    withDocuments: list.filter((s) => s.documents.length > 0).length,
    personalCount: list.filter((s) => s.segment === 'personal').length,
    businessCount: list.filter((s) => s.segment === 'empresa').length,
  };
}

export function getStatusMeta(
  status: AdminStatus
): { label: string; badge: string; dot: string } {
  const meta: Record<
    AdminStatus,
    { label: string; badge: string; dot: string }
  > = {
    recibida: {
      label: STATUS_LABELS.recibida,
      badge: 'border-sky-200 bg-sky-50 text-sky-700',
      dot: 'bg-sky-500',
    },
    en_estudio: {
      label: STATUS_LABELS.en_estudio,
      badge: 'border-amber-200 bg-amber-50 text-amber-700',
      dot: 'bg-amber-500',
    },
    aprobada: {
      label: STATUS_LABELS.aprobada,
      badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
      dot: 'bg-emerald-500',
    },
    rechazada: {
      label: STATUS_LABELS.rechazada,
      badge: 'border-rose-200 bg-rose-50 text-rose-700',
      dot: 'bg-rose-500',
    },
  };
  return meta[status];
}

/* ----------------------------- Formato ----------------------------- */

export function formatAdminDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function exportSubmissionsCsv(
  list: AdminSubmission[],
  fileName = 'solicitudes-prestamonova.csv'
): void {
  const headers = [
    'Referencia',
    'Fecha',
    'Estado',
    'Linea',
    'Perfil',
    'Finalidad',
    'Importe (EUR)',
    'Plazo (meses)',
    'Cuota mensual (EUR)',
    'TIN (%)',
    'TAE (%)',
    'Total a devolver (EUR)',
    'Nombre',
    'Apellidos',
    'Razon social',
    'Email',
    'Telefono',
    'Fecha nacimiento',
    'Pais',
    'Ciudad',
    'Situacion',
    'Ingresos netos (EUR)',
    'Cargas mensuales (EUR)',
    'Vivienda',
    'Forma juridica',
    'Antiguedad',
    'Facturacion anual (EUR)',
    'IBAN',
    'Comentarios',
    'Documentos',
    'Acepta comunicaciones',
    'Notas del administrador',
  ];

  const escape = (val: unknown) => {
    const str = val === undefined || val === null ? '' : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = list.map((s) =>
    [
      s.reference,
      formatAdminDate(s.createdAt),
      getStatusMeta(s.status).label,
      s.segment === 'empresa' ? 'Empresa' : 'Personal',
      s.profileLabel,
      s.purposeLabel,
      s.amount,
      s.months,
      s.monthlyPayment.toFixed(2),
      s.tin,
      s.tae.toFixed(2),
      s.totalPayment.toFixed(2),
      s.firstName,
      s.lastName,
      s.companyName ?? '',
      s.email,
      s.phone,
      s.birth ?? '',
      s.country,
      s.city,
      s.employmentStatus,
      s.monthlyIncome,
      s.monthlyCharges ?? '',
      s.housing ?? '',
      s.legalForm ?? '',
      s.seniority ?? '',
      s.annualTurnover ?? '',
      s.iban ?? '',
      s.comments ?? '',
      s.documents.map((d) => `${d.kindLabel}: ${d.fileName}`).join(' | '),
      s.marketing ? 'Si' : 'No',
      s.adminNotes,
    ]
      .map(escape)
      .join(';')
  );

  const csv =
    'data:text/csv;charset=utf-8,\uFEFF' +
    [headers.map(escape).join(';'), ...rows].join('\n');
  const link = document.createElement('a');
  link.setAttribute('href', encodeURI(csv));
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/* -------------------- Resumen en texto WhatsApp -------------------- */

export function buildAdminWhatsAppReply(s: AdminSubmission): string {
  const summary = calculateLoanSummary(s.amount, s.months, s.tin);
  return [
    `*PRESTAMO NOVA - RESPUESTA A TU SOLICITUD*`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `📋 *Expediente:* ${s.reference}`,
    `👤 *Titular:* ${s.firstName} ${s.lastName}`,
    `💰 *Importe:* ${formatCurrencyES(s.amount, 0)} a ${s.months} meses`,
    `💳 *Cuota confirmada:* ${formatCurrencyES(summary.monthlyPayment)}/mes`,
    `📈 *Tipo aplicable:* TIN ${formatPercentES(s.tin)} (TAE ${formatPercentES(s.tae)})`,
    `📌 *Estado actual:* ${getStatusMeta(s.status).label}`,
    ...(s.adminNotes ? [`📝 *Mensaje del asesor:* ${s.adminNotes}`] : []),
    ``,
    `_Para continuar, responde directamente a este mensaje._`,
  ].join('\n');
}

export type { LoanSegment };
