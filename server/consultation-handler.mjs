import { randomUUID } from 'node:crypto';
import { validateConsultation } from './consultations.mjs';

const maxBody = 16_384;

export function json(response, status, value) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(value));
}

export function createConsultationHandler(deliver) {
  return async (request, response) => {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST');
      return json(response, 405, { ok: false });
    }
    if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
      return json(response, 415, { ok: false });
    }

    let size = 0;
    const chunks = [];
    for await (const chunk of request.iterator({ destroyOnReturn: false })) {
      size += chunk.length;
      if (size > maxBody) {
        request.resume();
        return json(response, 413, { ok: false });
      }
      chunks.push(chunk);
    }

    let values;
    try {
      values = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return json(response, 400, { ok: false });
    }

    const { data, errors } = validateConsultation(values);
    if (Object.keys(errors).length) return json(response, 422, { ok: false, errors });

    const id = randomUUID();
    try {
      await deliver({ id, receivedAt: new Date().toISOString(), ...data });
    } catch (error) {
      console.error('MAR.tech consultation delivery failed:', error.code ?? error.name);
      return json(response, 503, { ok: false });
    }
    return json(response, 201, { ok: true, id });
  };
}
