import { createReadStream } from 'node:fs';
import { appendFile, mkdir, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { dirname, extname, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createGzip } from 'node:zlib';
import { sitePages } from '../src/app/site-pages.ts';
import { validateConsultation } from './consultations.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const browser = resolve(root, 'dist', 'martech-angular', 'browser');
const defaultRequestFile = resolve(root, 'data', 'consultations.jsonl');
const maxBody = 16_384;
const pagePaths = new Set(sitePages.map(page => page.path));
const compressible = new Set(['.html', '.css', '.js', '.txt', '.xml']);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png',
  '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8',
};

function json(response, status, value) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(value));
}

async function recordConsultation(request, response, requestFile) {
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
  const entry = { id, receivedAt: new Date().toISOString(), ...data };
  await mkdir(dirname(requestFile), { recursive: true, mode: 0o700 });
  await appendFile(requestFile, JSON.stringify(entry) + '\n', { encoding: 'utf8', mode: 0o600, flush: true });
  return json(response, 201, { ok: true, id });
}

async function serveStatic(request, response, path, search) {
  if (!['GET', 'HEAD'].includes(request.method)) return json(response, 405, { ok: false });
  const canonical = path.replace(/(?:\/index\.html|\.html|\/)+$/, '') || '/';
  if (path !== canonical && pagePaths.has(canonical)) {
    response.writeHead(308, { Location: canonical + search });
    return response.end();
  }
  const asset = path === '/' ? '/index.html' : pagePaths.has(path) ? `${path}.html` : path;
  const target = resolve(browser, '.' + asset);
  if (!target.startsWith(browser + sep)) return json(response, 404, { ok: false });

  const file = await stat(target, { throwIfNoEntry: false }).catch(() => undefined);
  if (file?.isFile()) return sendFile(request, response, target, file);

  const notFound = resolve(browser, '404.html');
  const fallback = await stat(notFound, { throwIfNoEntry: false });
  if (fallback?.isFile()) return sendFile(request, response, notFound, fallback, 404);
  return json(response, 404, { ok: false });
}

function sendFile(request, response, target, file, status = 200) {
  const extension = extname(target);
  const canCompress = compressible.has(extension) && file.size >= 1024;
  const gzip = canCompress && acceptsGzip(request.headers['accept-encoding']);
  const cache = /[.-][A-Z0-9]{8}\.(js|css)$/.test(target) ? 'public, max-age=31536000, immutable' : 'no-cache';
  response.writeHead(status, {
    'Content-Type': types[extension] || 'application/octet-stream',
    ...(gzip ? { 'Content-Encoding': 'gzip' } : { 'Content-Length': file.size }),
    ...(canCompress ? { Vary: 'Accept-Encoding' } : {}),
    'Cache-Control': cache,
    'X-Content-Type-Options': 'nosniff',
    ...(target === resolve(browser, '404.html') ? { 'X-Robots-Tag': 'noindex' } : {}),
  });
  if (request.method === 'HEAD') return response.end();
  const streams = [createReadStream(target)];
  if (gzip) streams.push(createGzip());
  pipeline([...streams, response], () => {});
}

function acceptsGzip(header = '') {
  const options = header.toLowerCase().split(',').map(value => value.trim().split(/\s*;\s*/));
  const option = options.find(([type]) => type === 'gzip') ?? options.find(([type]) => type === '*');
  return option !== undefined && Number(option[1]?.replace(/^q\s*=\s*/, '') ?? 1) > 0;
}

export function createMartechServer({ requestFile = defaultRequestFile, apiOnly = false } = {}) {
  return createServer(async (request, response) => {
    try {
      let path, search;
      try {
        const url = new URL(request.url, 'http://localhost');
        path = decodeURIComponent(url.pathname);
        search = url.search;
      } catch {
        return json(response, 400, { ok: false });
      }
      if (path === '/api/consultations') return await recordConsultation(request, response, requestFile);
      if (apiOnly) return json(response, 404, { ok: false });
      await serveStatic(request, response, path, search);
    } catch (error) {
      console.error('MAR.tech request failed:', error.code || error.name);
      if (!response.headersSent) json(response, 503, { ok: false });
      else response.destroy();
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const apiOnly = process.argv.includes('--api-only');
  const requestFile = process.env.MARTECH_REQUEST_FILE ? resolve(process.env.MARTECH_REQUEST_FILE) : defaultRequestFile;
  const port = Number(process.env.PORT || 4300);
  const host = process.env.MARTECH_HOST || '127.0.0.1';
  const server = createMartechServer({ requestFile, apiOnly });
  server.listen(port, host, () => {
    console.log(`MAR.tech ${apiOnly ? 'API' : 'preview'}: http://${host}:${port}`);
  });
}
