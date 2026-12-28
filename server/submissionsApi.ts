/* ------------------------------------------------------------------ */
/*  API de solicitudes — Neon Postgres                                 */
/*  Lógica compartida entre las funciones Vercel (api/) y el           */
/*  middleware de desarrollo de Vite (vite.config.ts).                 */
/* ------------------------------------------------------------------ */

import type { IncomingMessage, ServerResponse } from 'node:http';
import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

let cachedSql: NeonQueryFunction<false, false> | null = null;

function getSql(): NeonQueryFunction<false, false> {
  if (!cachedSql) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error('DATABASE_URL no está configurada');
    }
    cachedSql = neon(url);
  }
  return cachedSql;
}

const ADMIN_PASSCODE_FALLBACK = 'prestamonova2026';

const VALID_STATUSES = ['recibida', 'en_estudio', 'aprobada', 'rechazada'];

function isAdminRequest(req: IncomingMessage): boolean {
  const provided = req.headers['x-admin-passcode'];
  const expected = process.env.ADMIN_PASSCODE || ADMIN_PASSCODE_FALLBACK;
  return provided === expected;
}

async function readJsonBody<T>(req: IncomingMessage): Promise<T> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(chunk as Buffer);
  }
  const raw = Buffer.concat(chunks).toString('utf8').replace(/^\uFEFF/, '');
  if (!raw) return {} as T;
  return JSON.parse(raw) as T;
}

function sendJson(res: ServerResponse, status: number, data: unknown): void {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

/* ------------------------- Mapeo fila <-> objeto -------------------- */

interface SubmissionRow {
  id: string;
  reference: string;
  created_at: string | Date;
  segment: string;
  profile_label: string;
  purpose_label: string;
  amount: string | number;
  months: number;
  monthly_payment: string | number;
  tin: string | number;
  tae: string | number;
  total_payment: string | number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birth: string | null;
  country: string | null;
  city: string | null;
  company_name: string | null;
  employment_status: string | null;
  monthly_income: string | number | null;
  monthly_charges: string | number | null;
  housing: string | null;
  legal_form: string | null;
  seniority: string | null;
  annual_turnover: string | number | null;
  iban: string | null;
  comments: string | null;
  status: string;
  admin_notes: string;
  marketing: boolean;
  documents: unknown;
  whatsapp_url: string | null;
  whatsapp_text: string | null;
}

const num = (v: string | number | null | undefined): number | undefined =>
  v === null || v === undefined ? undefined : Number(v);

const str = (v: string | null | undefined): string | undefined =>
  v === null || v === undefined ? undefined : v;

export interface SubmissionDto {
  id: string;
  reference: string;
  createdAt: string;
  segment: 'personal' | 'empresa';
  profileLabel: string;
  purposeLabel: string;
  amount: number;
  months: number;
  monthlyPayment: number;
  tin: number;
  tae: number;
  totalPayment: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birth?: string;
  country: string;
  city: string;
  companyName?: string;
  employmentStatus: string;
  monthlyIncome: number;
  monthlyCharges?: number;
  housing?: string;
  legalForm?: string;
  seniority?: string;
  annualTurnover?: number;
  iban?: string;
  comments?: string;
  status: string;
  adminNotes: string;
  marketing: boolean;
  documents: unknown[];
  whatsappUrl: string;
  whatsappText: string;
}

function rowToSubmission(row: SubmissionRow): SubmissionDto {
  return {
    id: row.id,
    reference: row.reference,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : new Date(row.created_at).toISOString(),
    segment: row.segment === 'empresa' ? 'empresa' : 'personal',
    profileLabel: row.profile_label,
    purposeLabel: row.purpose_label,
    amount: Number(row.amount),
    months: Number(row.months),
    monthlyPayment: Number(row.monthly_payment),
    tin: Number(row.tin),
    tae: Number(row.tae),
    totalPayment: Number(row.total_payment),
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    birth: str(row.birth),
    country: row.country ?? '',
    city: row.city ?? '',
    companyName: str(row.company_name),
    employmentStatus: row.employment_status ?? '',
    monthlyIncome: Number(row.monthly_income ?? 0),
    monthlyCharges: num(row.monthly_charges),
    housing: str(row.housing),
    legalForm: str(row.legal_form),
    seniority: str(row.seniority),
    annualTurnover: num(row.annual_turnover),
    iban: str(row.iban),
    comments: str(row.comments),
    status: row.status,
    adminNotes: row.admin_notes ?? '',
    marketing: Boolean(row.marketing),
    documents: Array.isArray(row.documents) ? row.documents : [],
    whatsappUrl: row.whatsapp_url ?? '',
    whatsappText: row.whatsapp_text ?? '',
  };
}

const SELECT_COLUMNS = `
  id, reference, created_at, segment, profile_label, purpose_label,
  amount, months, monthly_payment, tin, tae, total_payment,
  first_name, last_name, email, phone, birth, country, city,
  company_name, employment_status, monthly_income, monthly_charges,
  housing, legal_form, seniority, annual_turnover, iban, comments,
  status, admin_notes, marketing, documents, whatsapp_url, whatsapp_text
`;

/* ------------------------------ Rutas -------------------------------- */

/**
 * Gestiona /api/submissions y /api/submissions/:id.
 *
 *  GET    /api/submissions          → lista (solo admin)
 *  POST   /api/submissions          → crea una solicitud (público)
 *  DELETE /api/submissions?all=1    → vacía todo (solo admin)
 *  PATCH  /api/submissions/:id      → actualiza estado/notas (solo admin)
 *  DELETE /api/submissions/:id      → elimina una solicitud (solo admin)
 */
export async function handleSubmissionsApi(
  req: IncomingMessage,
  res: ServerResponse,
  id?: string
): Promise<void> {
  const method = (req.method || 'GET').toUpperCase();

  try {
    const sql = getSql();

    /* ---- GET lista (admin) ---- */
    if (!id && method === 'GET') {
      if (!isAdminRequest(req)) {
        sendJson(res, 401, { error: 'No autorizado' });
        return;
      }
      const rows = (await sql.query(
        `select ${SELECT_COLUMNS} from submissions order by created_at desc`
      )) as unknown as SubmissionRow[];
      sendJson(res, 200, { submissions: rows.map(rowToSubmission) });
      return;
    }

    /* ---- POST crear (público) ---- */
    if (!id && method === 'POST') {
      const body = await readJsonBody<Record<string, unknown>>(req);
      if (!body || typeof body !== 'object' || !body.reference) {
        sendJson(res, 400, { error: 'Datos de solicitud incompletos' });
        return;
      }
      const docs = Array.isArray(body.documents) ? body.documents : [];
      const inserted = (await sql.query(
        `insert into submissions (
           id, reference, segment, profile_label, purpose_label,
           amount, months, monthly_payment, tin, tae, total_payment,
           first_name, last_name, email, phone, birth, country, city,
           company_name, employment_status, monthly_income, monthly_charges,
           housing, legal_form, seniority, annual_turnover, iban, comments,
           status, admin_notes, marketing, documents, whatsapp_url, whatsapp_text
         ) values (
           $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,
           $12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,
           $23,$24,$25,$26,$27,$28,
           $32,$33,$34,$29,$30,$31
         ) returning id`,
        [
          String(body.id ?? `adm_${Date.now()}_${Math.floor(Math.random() * 10000)}`),
          String(body.reference),
          String(body.segment ?? 'personal'),
          String(body.profileLabel ?? ''),
          String(body.purposeLabel ?? ''),
          Number(body.amount ?? 0),
          Number(body.months ?? 0),
          Number(body.monthlyPayment ?? 0),
          Number(body.tin ?? 0),
          Number(body.tae ?? 0),
          Number(body.totalPayment ?? 0),
          String(body.firstName ?? ''),
          String(body.lastName ?? ''),
          String(body.email ?? ''),
          String(body.phone ?? ''),
          str(body.birth as string) ?? null,
          str(body.country as string) ?? null,
          str(body.city as string) ?? null,
          str(body.companyName as string) ?? null,
          str(body.employmentStatus as string) ?? null,
          Number(body.monthlyIncome ?? 0),
          num(body.monthlyCharges as number) ?? null,
          str(body.housing as string) ?? null,
          str(body.legalForm as string) ?? null,
          str(body.seniority as string) ?? null,
          num(body.annualTurnover as number) ?? null,
          str(body.iban as string) ?? null,
          str(body.comments as string) ?? null,
          JSON.stringify(docs),
          str(body.whatsappUrl as string) ?? null,
          str(body.whatsappText as string) ?? null,
          // status / admin_notes / marketing — se aceptan solo valores válidos
          // (permiten la migración desde el antiguo localStorage)
          VALID_STATUSES.includes(body.status as string)
            ? (body.status as string)
            : 'recibida',
          typeof body.adminNotes === 'string' ? body.adminNotes : '',
          typeof body.marketing === 'boolean' ? body.marketing : true,
        ]
      )) as unknown as Array<{ id: string }>;

      sendJson(res, 201, { id: inserted[0]?.id });
      return;
    }

    /* ---- DELETE todo (admin) ---- */
    if (!id && method === 'DELETE') {
      if (!isAdminRequest(req)) {
        sendJson(res, 401, { error: 'No autorizado' });
        return;
      }
      const url = new URL(req.url || '/', 'http://localhost');
      if (url.searchParams.get('all') === '1') {
        await sql.query(`delete from submissions`);
        sendJson(res, 200, { deleted: 'all' });
        return;
      }
      sendJson(res, 400, { error: 'Parámetro all=1 requerido' });
      return;
    }

    /* ---- PATCH / DELETE por id (admin) ---- */
    if (id && (method === 'PATCH' || method === 'DELETE')) {
      if (!isAdminRequest(req)) {
        sendJson(res, 401, { error: 'No autorizado' });
        return;
      }

      if (method === 'DELETE') {
        await sql.query(`delete from submissions where id = $1`, [id]);
        sendJson(res, 200, { deleted: id });
        return;
      }

      // PATCH
      const body = await readJsonBody<Record<string, unknown>>(req);
      const sets: string[] = [];
      const values: unknown[] = [];
      const push = (column: string, value: unknown) => {
        values.push(value);
        sets.push(`${column} = $${values.length}`);
      };

      if (typeof body.status === 'string') push('status', body.status);
      if (typeof body.adminNotes === 'string') push('admin_notes', body.adminNotes);
      if (typeof body.marketing === 'boolean') push('marketing', body.marketing);

      if (sets.length === 0) {
        sendJson(res, 400, { error: 'Nada que actualizar' });
        return;
      }

      values.push(id);
      const rows = (await sql.query(
        `update submissions set ${sets.join(', ')} where id = $${values.length} returning id`,
        values
      )) as unknown as Array<{ id: string }>;

      if (rows.length === 0) {
        sendJson(res, 404, { error: 'Solicitud no encontrada' });
        return;
      }
      sendJson(res, 200, { id: rows[0].id });
      return;
    }

    sendJson(res, 405, { error: 'Método no permitido' });
  } catch (error) {
    console.error('[submissionsApi]', error);
    sendJson(res, 500, { error: 'Error interno del servidor' });
  }
}