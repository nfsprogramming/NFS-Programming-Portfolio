import http from 'node:http';
import { GoogleGenAI } from '@google/genai';

const PORT = Number.parseInt(process.env.PORT || '8787', 10);
const HOST = process.env.HOST || '127.0.0.1';
const TRUST_PROXY = process.env.TRUST_PROXY === 'true';
const MAX_BODY_BYTES = 4096;
const MAX_PROMPT_LENGTH = 1000;
const RATE_LIMIT_WINDOW_MS = Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10);
const RATE_LIMIT_MAX = Number.parseInt(process.env.RATE_LIMIT_MAX || '10', 10);
const REQUEST_TIMEOUT_MS = 15000;

const SYSTEM_INSTRUCTION =
  'You are a professional copywriter specializing in personal branding and portfolios. ' +
  'Write compelling, concise, and modern copy that sounds human and authentic. ' +
  'Use a tone that is professional yet approachable. ' +
  'Only assist with portfolio copywriting, bios, project descriptions, and skill summaries.';

const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

/** @type {Map<string, number[]>} */
const rateLimitStore = new Map();

function getClientIp(req) {
  if (TRUST_PROXY) {
    const realIp = req.headers['x-real-ip'];
    if (typeof realIp === 'string' && realIp.trim()) {
      return realIp.trim();
    }
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.trim()) {
      return forwarded.split(',')[0].trim();
    }
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (rateLimitStore.get(ip) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);

  // Prevent unbounded memory growth from stale IPs
  if (rateLimitStore.size > 5000) {
    for (const [key, list] of rateLimitStore.entries()) {
      const active = list.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        rateLimitStore.delete(key);
      }
    }
  }

  return false;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let totalBytes = 0;
    const chunks = [];

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', () => reject(new Error('READ_ERROR')));
  });
}

async function handleGenerate(req, res) {
  const contentType = req.headers['content-type'] || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    sendJson(res, 415, { error: 'Content-Type must be application/json.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    sendJson(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { error: 'Request payload is too large.' });
      return;
    }
    sendJson(res, 400, { error: 'Invalid JSON request body.' });
    return;
  }

  const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
  if (!prompt) {
    sendJson(res, 400, { error: 'Prompt must be a non-empty string.' });
    return;
  }
  if (prompt.length > MAX_PROMPT_LENGTH) {
    sendJson(res, 400, { error: `Prompt must be ${MAX_PROMPT_LENGTH} characters or fewer.` });
    return;
  }

  if (!ai) {
    sendJson(res, 503, { error: 'AI service is not configured on the server.' });
    return;
  }

  try {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('TIMEOUT')), REQUEST_TIMEOUT_MS)
    );

    const response = await Promise.race([
      ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          maxOutputTokens: 512,
        },
      }),
      timeoutPromise,
    ]);

    sendJson(res, 200, { text: response.text || '' });
  } catch (err) {
    const isTimeout = err instanceof Error && err.message === 'TIMEOUT';
    console.error(`[api/generate] ${isTimeout ? 'Request timed out' : 'Generation failed'}`);
    sendJson(res, isTimeout ? 504 : 502, {
      error: isTimeout
        ? 'The AI service took too long to respond. Please try again.'
        : 'Failed to generate content. Please try again.',
    });
  }
}

const server = http.createServer(async (req, res) => {
  const url = req.url?.split('?')[0] || '/';

  if (req.method === 'GET' && url === '/api/health') {
    sendJson(res, 200, { status: 'ok' });
    return;
  }

  if (req.method === 'POST' && url === '/api/generate') {
    await handleGenerate(req, res);
    return;
  }

  sendJson(res, 404, { error: 'Not found.' });
});

server.listen(PORT, HOST, () => {
  console.log(`Portfolio API listening on http://${HOST}:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
