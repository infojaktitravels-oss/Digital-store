// Receives order, review and contact submissions from index.html (replaces Netlify Forms)
// and forwards them server-side to the Google Sheet webhook (`orderWebhookUrl` in config.js,
// or the ORDER_WEBHOOK_URL environment variable if set).
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const MAX_BODY = 10_000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Allowed fields per form type: [maxLength, required]. Anything else is dropped.
const SCHEMAS = {
  order: {
    orderId: [100, true], name: [100, true], email: [254, true], payerEmail: [254, false],
    items: [2000, true], total: [20, true],
  },
  review: {
    product: [200, true], rating: [1, true], name: [60, true], title: [80, true], text: [800, true],
  },
  contact: { name: [60, true], email: [254, true], message: [1000, true] },
};

let configPromise;
function loadStoreConfig() {
  configPromise ??= readFile(path.join(process.cwd(), 'config.js'), 'utf8')
    .then((src) => {
      const sandbox = { window: {} };
      vm.runInNewContext(src, sandbox, { timeout: 500 });
      return sandbox.window.STORE || {};
    })
    .catch((err) => {
      console.error('Could not read config.js', err);
      configPromise = undefined;
      return {};
    });
  return configPromise;
}

async function webhookUrl() {
  const url = process.env.ORDER_WEBHOOK_URL || (await loadStoreConfig()).orderWebhookUrl;
  try {
    return url && new URL(url).protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

function validate(input) {
  if (!input || typeof input !== 'object') return { error: 'Invalid payload' };
  const schema = SCHEMAS[input.type];
  if (!schema) return { error: 'Unknown form type' };

  const record = { type: input.type, date: new Date().toISOString() };
  for (const [field, [max, required]] of Object.entries(schema)) {
    const raw = input[field];
    const value = raw === undefined || raw === null ? '' : String(raw).trim();
    if (!value) {
      if (required) return { error: `Missing ${field}` };
      record[field] = '';
      continue;
    }
    if (value.length > max) return { error: `${field} is too long` };
    record[field] = value;
  }

  if (record.email && !EMAIL.test(record.email)) return { error: 'Invalid email' };
  if (record.payerEmail && !EMAIL.test(record.payerEmail)) return { error: 'Invalid payer email' };
  if (record.type === 'review') {
    const rating = Number(record.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { error: 'Invalid rating' };
    record.rating = rating;
  }
  if (record.type === 'order' && !/^\d+(\.\d{1,2})?$/.test(record.total)) {
    return { error: 'Invalid total' };
  }
  return { record };
}

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json({ ok: false, error: 'Forbidden' }, 403);
    } catch {
      return json({ ok: false, error: 'Forbidden' }, 403);
    }
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return json({ ok: false, error: 'Payload too large' }, 413);

  let input;
  try {
    input = JSON.parse(text);
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400);
  }

  const { record, error } = validate(input);
  if (error) return json({ ok: false, error }, 400);

  const url = await webhookUrl();
  if (!url) {
    console.error('No Google Sheet webhook configured; submission not stored', record.type);
    return json({ ok: false, error: 'Storage not configured' }, 503);
  }

  try {
    // Same text/plain JSON body the browser used to send, so the existing Apps Script keeps working.
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(record),
      redirect: 'follow',
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error('Forwarding to Google Sheet failed', record.type, err);
    return json({ ok: false, error: 'Could not save submission' }, 502);
  }

  return json({ ok: true });
}
