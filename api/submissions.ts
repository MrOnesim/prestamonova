import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleSubmissionsApi } from './_lib/submissionsApi';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  return handleSubmissionsApi(req, res);
}