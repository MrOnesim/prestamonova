import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleSubmissionsApi } from '../server/submissionsApi';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  return handleSubmissionsApi(req, res);
}