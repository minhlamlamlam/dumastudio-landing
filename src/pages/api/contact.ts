import type { APIRoute } from 'astro';

// The only server-side code of the site: receives the feasibility form and
// e-mails it to the studio through Resend. Needs RESEND_API_KEY in Vercel.
export const prerender = false;

// CONTACT_TO may hold several addresses separated by commas (set in Vercel, not here:
// the repository is public).
const TO = (import.meta.env.CONTACT_TO ?? 'support@dumastudio.app')
  .split(',')
  .map((a: string) => a.trim())
  .filter(Boolean);
const FROM = import.meta.env.CONTACT_FROM ?? 'Duma Studio AI <formulaire@dumastudio.app>';
const ALLOWED_HOSTS = ['www.dumastudio.app', 'dumastudio.app', 'localhost', '127.0.0.1'];

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('origin');
  if (origin) {
    let host = '';
    try {
      host = new URL(origin).hostname;
    } catch {
      /* malformed origin: rejected below */
    }
    if (!ALLOWED_HOSTS.includes(host) && !host.endsWith('.vercel.app')) return json(403, { ok: false });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: 'invalid_json' });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend it worked.
  if (str(body.website, 200)) return json(200, { ok: true });

  const d = {
    task: str(body.task, 2000),
    frequency: str(body.frequency, 60),
    time: str(body.time, 60),
    people: str(body.people, 60),
    sources: Array.isArray(body.sources) ? body.sources.map((s) => str(s, 60)).filter(Boolean).slice(0, 10) : [],
    tools: str(body.tools, 300),
    goal: str(body.goal, 500),
    name: str(body.name, 120),
    company: str(body.company, 160),
    sector: str(body.sector, 60),
    email: str(body.email, 200),
    phone: str(body.phone, 40),
    lang: body.lang === 'en' ? 'EN' : 'FR',
  };

  const missing = (['task', 'frequency', 'time', 'people', 'name', 'company', 'sector', 'email'] as const).filter((k) => !d[k]);
  if (missing.length || d.task.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    return json(422, { ok: false, error: 'invalid_fields', fields: missing });
  }

  const key = import.meta.env.RESEND_API_KEY;
  if (!key) {
    console.error('contact: RESEND_API_KEY is not set');
    return json(500, { ok: false, error: 'not_configured' });
  }

  const rows: [string, string][] = [
    ['Tâche à automatiser', d.task],
    ['Fréquence', d.frequency],
    ['Temps perdu par semaine', d.time],
    ['Personnes concernées', d.people],
    ['Où sont les informations', d.sources.join(', ') || '—'],
    ['Logiciels utilisés', d.tools || '—'],
    ['Objectif recherché', d.goal || '—'],
    ['Nom', d.name],
    ['Société', d.company],
    ['Secteur', d.sector],
    ['E-mail', d.email],
    ['Téléphone', d.phone || '—'],
    ['Langue du formulaire', d.lang],
  ];
  const text = rows.map(([k, v]) => `${k} : ${v}`).join('\n\n');
  const html = `<table style="font-family:system-ui,sans-serif;font-size:15px;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join('')}</table>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: TO,
      reply_to: d.email,
      subject: `Demande de faisabilité — ${d.company} (${d.sector})`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error('contact: Resend error', res.status, (await res.text()).slice(0, 500));
    return json(502, { ok: false, error: 'send_failed' });
  }
  return json(200, { ok: true });
};
