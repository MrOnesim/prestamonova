import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleSubmissionsApi } from '../../server/submissionsApi';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  // Vercel añade los segmentos de ruta dinámica a la query de la URL.
  const url = new URL(req.url || '/', 'http://localhost');
  const rawId = url.searchParams.get('id') ?? undefined;
  const submissionId = Array.isArray(rawId) ? rawId[0] : rawId;
  if (!submissionId) {
    res.statusCode = 400;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Falta el identificador' }));
    return;
  }
  return handleSubmissionsApi(req, res, submissionId);
}