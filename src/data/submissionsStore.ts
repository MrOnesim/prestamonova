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
/*  Ahora las solicitudes se guardan en Neon Postgres a través de las   */
/*  funciones serverless /api/submissions (ver carpeta api/ y server/). */

const API_BASE = '/api/submissions';

function adminHeaders(): Record<string, string> {
  return {
    'content-type': 'application/json',
    'x-admin-passcode': ADMIN_PASSCODE,
  };
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (!res.ok) {
    let message = `Error ${res.status}`;
    try {
      const body = (await res.json()) as { error?: string };
      if (body.error) message = body.error;
    } catch {
      // El cuerpo no era JSON
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

export async function getSubmissions(): Promise<AdminSubmission[]> {
  const body = await apiFetch<{ submissions: AdminSubmission[] }>('', {
    headers: adminHeaders(),
  });
  return Array.isArray(body.submissions) ? body.submissions : [];
}

export async function saveSubmission(
  data: FullLoanFormData
): Promise<AdminSubmission & { failedDocuments: DocumentEntry['kind'][] }> {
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

  const id = `adm_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

  // 1) La demande d'abord (sans les fichiers : évite la limite de 4,5 MB
  //    par requête de Vercel).
  await apiFetch('', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      ...data,
      id,
      documents: [],
      status: 'recibida',
      adminNotes: '',
      marketing: true,
      whatsappUrl: generateLoanWhatsappUrl(data),
      whatsappText: generateLoanWhatsappText(data),
    }),
  });

  // 2) Puis chaque pièce jointe dans sa propre requête.
  //    En cas d'échec, on n'interrompt pas l'envoi mais on signale les
  //    documents concernés pour afficher un avertissement à l'utilisateur.
  const results = await Promise.allSettled(
    documents.map((entry) => uploadSubmissionDocument(id, entry))
  );
  const failedDocuments = documents
    .filter((_, i) => results[i].status === 'rejected')
    .map((d) => d.kind);

  return {
    ...data,
    id,
    documents,
    status: 'recibida',
    adminNotes: '',
    marketing: true,
    whatsappUrl: generateLoanWhatsappUrl(data),
    whatsappText: generateLoanWhatsappText(data),
    failedDocuments,
  };
}

/** Envoie une pièce jointe pour une demande existante. */
export async function uploadSubmissionDocument(
  id: string,
  entry: DocumentEntry
): Promise<void> {
  await apiFetch(
    `?id=${encodeURIComponent(id)}&doc=${encodeURIComponent(entry.kind)}`,
    {
      method: 'PATCH',
      headers: adminHeaders(),
      body: JSON.stringify(entry),
    }
  );
}

export async function updateSubmission(
  id: string,
  patch: Partial<Pick<AdminSubmission, 'status' | 'adminNotes' | 'marketing'>>
): Promise<void> {
  await apiFetch(`?id=${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: adminHeaders(),
    body: JSON.stringify(patch),
  });
}

export async function deleteSubmission(id: string): Promise<void> {
  await apiFetch(`?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  });
}

export async function clearAllSubmissions(): Promise<void> {
  await apiFetch('?all=1', {
    method: 'DELETE',
    headers: adminHeaders(),
  });
}

/* ---------- Migración única desde el antiguo localStorage ---------- */

const MIGRATION_KEY = 'prestamonova_admin_migrated_v1';

/**
 * Si existen solicitudes del antiguo almacenamiento local (previo a Neon),
 * las envía a la base de datos una sola vez y limpia el localStorage.
 */
export async function migrateLocalSubmissionsOnce(): Promise<number> {
  try {
    if (localStorage.getItem(MIGRATION_KEY)) return 0;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(MIGRATION_KEY, '1');
      return 0;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(MIGRATION_KEY, '1');
      return 0;
    }
    let sent = 0;
    for (const item of parsed as AdminSubmission[]) {
      try {
        await apiFetch('', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(item),
        });
        sent += 1;
      } catch {
        // Si falla una, se reintentará en la próxima carga
        return sent;
      }
    }
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(MIGRATION_KEY, '1');
    return sent;
  } catch {
    return 0;
  }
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
