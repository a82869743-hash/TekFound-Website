/**
 * Inquiry form endpoint — runs as a Vercel Function (everything else on the site is static).
 *
 * Receives the contact form (multipart/form-data), validates it and emails it — with the
 * optional attachment — through the Resend email API (https://resend.com).
 *
 * Vercel → Project → Settings → Environment Variables:
 *   RESEND_API_KEY      required  API key from resend.com
 *   CONTACT_TO_EMAIL    optional  inbox that receives inquiries (default info@tekfound.com)
 *   CONTACT_FROM_EMAIL  optional  sender on a domain verified in Resend,
 *                                 e.g. "Tekfound Website <website@tekfound.com>"
 *
 * Responds with JSON { ok: true } or { ok: false, error }. If anything fails, the page
 * offers the visitor WhatsApp / email instead, so no inquiry is lost.
 */
import type { APIRoute } from 'astro';
import { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } from 'astro:env/server';
import { INQUIRY_OPTIONS } from '../../data/services';

export const prerender = false;

/** Vercel Functions accept request bodies up to 4.5 MB, so attachments are capped at 4 MB. */
const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED_EXT = ['pdf', 'zip', 'rar', '7z', 'jpg', 'jpeg', 'png', 'xlsx', 'csv', 'txt'];
const RATE_WINDOW_MS = 30_000;
const recent = new Map<string, number>(); // best-effort, per function instance

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

/** Trim, strip control characters (keeping newlines when allowed) and limit length. */
const clean = (v: FormDataEntryValue | null, max: number, multiline = false) => {
  if (typeof v !== 'string') return '';
  const stripped = multiline ? v.replace(/[^\P{C}\n\t]/gu, '') : v.replace(/\p{C}/gu, ' ');
  return stripped.trim().slice(0, max);
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  // Same-origin check (browsers always send Origin on cross-site POSTs).
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json(403, { ok: false, error: 'Forbidden' });
  }

  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_BYTES + 512 * 1024) {
    return json(413, { ok: false, error: 'The attachment is larger than 4 MB.' });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, error: 'Invalid form submission.' });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(form.get('website'), 200)) return json(200, { ok: true });

  const ip = request.headers.get('x-real-ip') || clientAddress || 'unknown';
  const now = Date.now();
  const last = recent.get(ip);
  if (last && now - last < RATE_WINDOW_MS) {
    return json(429, { ok: false, error: 'Please wait a moment before sending again.' });
  }

  const name = clean(form.get('name'), 100);
  const company = clean(form.get('company'), 120);
  const email = clean(form.get('email'), 160);
  const phone = clean(form.get('phone'), 20);
  const inquiry = clean(form.get('inquiry'), 80);
  const message = clean(form.get('message'), 4000, true);
  const nda = clean(form.get('nda'), 3) === 'yes';

  const errors: string[] = [];
  if (name.length < 2) errors.push('name');
  if (!/^[0-9+()\-\s]{7,20}$/.test(phone)) errors.push('phone');
  if (email && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(email)) errors.push('email');
  if (!(INQUIRY_OPTIONS as readonly string[]).includes(inquiry)) errors.push('inquiry');
  if (errors.length) return json(422, { ok: false, error: `Please check: ${errors.join(', ')}` });

  // Optional attachment
  let attachment: { filename: string; content: string } | undefined;
  const file = form.get('attachment');
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_BYTES) return json(413, { ok: false, error: 'The attachment is larger than 4 MB.' });
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!ALLOWED_EXT.includes(ext)) return json(415, { ok: false, error: 'This file type is not accepted.' });
    const base = file.name.replace(/\.[^.]*$/, '').replace(/[^A-Za-z0-9._-]+/g, '_').slice(0, 80) || 'attachment';
    attachment = {
      filename: `${base}.${ext}`,
      content: Buffer.from(await file.arrayBuffer()).toString('base64'),
    };
  }

  if (!RESEND_API_KEY) {
    console.error('[contact] RESEND_API_KEY is not set — cannot deliver inquiry.');
    return json(503, { ok: false, error: 'Email delivery is not configured.' });
  }

  const text = [
    'New inquiry from tekfound.com',
    '----------------------------------------',
    `Name:         ${name}`,
    `Company:      ${company || '—'}`,
    `Email:        ${email || '—'}`,
    `Contact no.:  ${phone}`,
    `Inquiry for:  ${inquiry}`,
    `NDA request:  ${nda ? 'Yes — client wants an NDA first' : 'No'}`,
    `Attachment:   ${attachment ? attachment.filename : 'None'}`,
    '',
    'Details:',
    message || '—',
    '',
    '----------------------------------------',
    `Sent: ${new Date().toISOString()} · IP: ${ip}`,
  ].join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      subject: `Website inquiry: ${inquiry} — ${name}`.replace(/[\r\n]+/g, ' '),
      text,
      ...(email ? { reply_to: email } : {}),
      ...(attachment ? { attachments: [attachment] } : {}),
    }),
  }).catch((err) => {
    console.error('[contact] Resend request failed', err);
    return null;
  });

  if (!res || !res.ok) {
    if (res) console.error('[contact] Resend error', res.status, await res.text().catch(() => ''));
    return json(502, { ok: false, error: 'Mail could not be sent.' });
  }

  recent.set(ip, now);
  if (recent.size > 5000) recent.clear();
  return json(200, { ok: true });
};

export const ALL: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
    status: 405,
    headers: { Allow: 'POST', 'Content-Type': 'application/json' },
  });
