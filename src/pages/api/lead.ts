import type { APIRoute } from 'astro';
import { url } from '../../utils';
import { LEAD_NOTIFY_TO, LEAD_NOTIFY_FROM, TURNSTILE_SITE_KEY } from '../../consts';

// Endpoint dinámico: no se prerenderiza, se ejecuta en el Worker de Cloudflare.
export const prerender = false;

const FIELDS = [
  'source',
  'campana',
  'nombre',
  'email',
  'negocio',
  'mensaje',
  'sector',
  'proceso',
  'horas',
  'metodo',
  'recomendacion',
] as const;

type Field = (typeof FIELDS)[number];
type LeadData = Partial<Record<Field, string>> & { _gotcha?: string; 'cf-turnstile-response'?: string };
type Lead = Record<Field, string | null>;

function clean(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, 2000) : null;
}

export const POST: APIRoute = async ({ request, locals }) => {
  const contentType = request.headers.get('content-type') ?? '';
  const wantsJson =
    contentType.includes('application/json') ||
    (request.headers.get('accept') ?? '').includes('application/json');

  // Parseo del cuerpo (JSON desde el JS, form-urlencoded sin JS)
  let data: LeadData = {};
  try {
    if (contentType.includes('application/json')) {
      data = (await request.json()) as LeadData;
    } else {
      const form = await request.formData();
      data = Object.fromEntries(form) as LeadData;
    }
  } catch {
    return reply(wantsJson, 400, { ok: false, error: 'Cuerpo de la petición no válido.' });
  }

  // Honeypot anti-spam: si viene relleno, fingimos éxito y descartamos.
  if (clean(data._gotcha)) {
    return reply(wantsJson, 200, { ok: true });
  }

  const email = clean(data.email);
  if (!email || !email.includes('@')) {
    return reply(wantsJson, 400, { ok: false, error: 'Hace falta un email válido.' });
  }

  // Antispam: solo se exige cuando están puestos la clave pública y el secreto.
  const turnstileSecret = locals.runtime?.env?.TURNSTILE_SECRET;
  if (TURNSTILE_SITE_KEY && turnstileSecret && !(await isHuman(turnstileSecret, data['cf-turnstile-response']))) {
    return reply(wantsJson, 403, { ok: false, error: 'No hemos podido comprobar que no eres un robot.' });
  }

  // Campos saneados una sola vez: se usan para guardar y para el aviso por email.
  const lead: Lead = {
    source: clean(data.source) ?? 'contacto',
    campana: clean(data.campana),
    nombre: clean(data.nombre),
    email,
    negocio: clean(data.negocio),
    mensaje: clean(data.mensaje),
    sector: clean(data.sector),
    proceso: clean(data.proceso),
    horas: clean(data.horas),
    metodo: clean(data.metodo),
    recomendacion: clean(data.recomendacion),
  };

  const db = locals.runtime?.env?.DB;

  if (!db) {
    // En `astro dev` no hay binding de D1; toleramos para poder probar el flujo.
    if (import.meta.env.DEV) {
      console.warn('[api/lead] Sin binding DB (dev): lead no guardado.', data);
      return reply(wantsJson, 200, { ok: true, stored: false });
    }
    return reply(wantsJson, 500, { ok: false, error: 'Almacenamiento no disponible.' });
  }

  try {
    await db
      .prepare(
        `INSERT INTO leads
           (source, campana, nombre, email, negocio, mensaje, sector, proceso, horas, metodo, recomendacion, user_agent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        lead.source,
        lead.campana,
        lead.nombre,
        lead.email,
        lead.negocio,
        lead.mensaje,
        lead.sector,
        lead.proceso,
        lead.horas,
        lead.metodo,
        lead.recomendacion,
        clean(request.headers.get('user-agent')),
      )
      .run();
  } catch (err) {
    console.error('[api/lead] Error al guardar el lead:', err);
    return reply(wantsJson, 500, { ok: false, error: 'No se pudo guardar el mensaje.' });
  }

  // Aviso por email a Gorka. No debe afectar a la respuesta del formulario: el
  // lead ya está guardado. Si hay ctx.waitUntil, se envía en segundo plano para
  // no añadir latencia; si no, se espera pero se tolera cualquier fallo.
  const apiKey = locals.runtime?.env?.RESEND_API_KEY;
  if (apiKey) {
    const sending = notifyByEmail(apiKey, lead).catch((err) => {
      console.error('[api/lead] No se pudo enviar el aviso por email:', err);
    });
    const waitUntil = locals.runtime?.ctx?.waitUntil;
    if (waitUntil) waitUntil(sending);
    else await sending;
  } else if (!import.meta.env.DEV) {
    console.warn('[api/lead] RESEND_API_KEY no configurado: lead guardado, sin aviso por email.');
  }

  if (wantsJson) {
    return reply(true, 200, { ok: true });
  }
  // Envío sin JavaScript: redirige a la página de gracias.
  return new Response(null, {
    status: 303,
    headers: { Location: url('/gracias/') },
  });
};

// Etiquetas legibles para el correo de aviso.
const LABELS: Record<Field, string> = {
  source: 'Origen',
  campana: 'Campaña',
  nombre: 'Nombre',
  email: 'Email',
  negocio: 'Negocio',
  mensaje: 'Mensaje',
  sector: 'Sector',
  proceso: 'Proceso',
  horas: 'Horas/semana',
  metodo: 'Cómo lo hace ahora',
  recomendacion: 'Recomendación mostrada',
};

// Comprueba con Cloudflare el código que genera el widget Turnstile.
async function isHuman(secret: string, token: string | undefined): Promise<boolean> {
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, response: token ?? '' }),
  });
  const result = (await res.json()) as { success: boolean };
  return result.success;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Envía el aviso de un nuevo lead a Gorka vía la API de Resend.
async function notifyByEmail(apiKey: string, lead: Lead): Promise<void> {
  const ORIGENES: Record<string, string> = {
    diagnostico: 'diagnóstico exprés',
    playbook: 'playbook IA',
    cordoba: 'página de Córdoba',
    contacto: 'contacto',
  };
  const origen = ORIGENES[lead.source ?? 'contacto'] ?? 'contacto';
  const quien = lead.nombre || lead.email || 'sin nombre';
  const subject = `Nuevo lead (${origen}): ${quien}`;

  const rows = FIELDS.filter((f) => lead[f])
    .map(
      (f) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#4c6158;vertical-align:top;white-space:nowrap;">${LABELS[f]}</td>` +
        `<td style="padding:4px 0;color:#0e231c;">${escapeHtml(lead[f] as string)}</td></tr>`,
    )
    .join('');

  const html =
    `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.5;color:#0e231c;">` +
    `<p style="margin:0 0 16px;">Nuevo lead desde la web de Eraldia.</p>` +
    `<table style="border-collapse:collapse;">${rows}</table>` +
    `<p style="margin:16px 0 0;color:#4c6158;">Responde directamente a este correo para contestar al lead.</p>` +
    `</div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: LEAD_NOTIFY_FROM,
      to: [LEAD_NOTIFY_TO],
      subject,
      html,
      // Responder al correo de aviso escribe directamente al lead.
      ...(lead.email ? { reply_to: lead.email } : {}),
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
  }
}

function reply(json: boolean, status: number, body: Record<string, unknown>): Response {
  if (json) {
    return new Response(JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }
  // Fallback sin JS: éxito → /gracias/, error → vuelve al contacto.
  const location = body.ok ? url('/gracias/') : url('/#contacto');
  return new Response(null, { status: 303, headers: { Location: location } });
}
