import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { resolveFreeSampleDelivery } from '../../../server/delivery-vault';
import { sendTemplateDeliveryEmail } from '../../../server/mailer';

export const prerender = false;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SubscribePayload {
  email?: unknown;
  source?: unknown;
}

export const POST: APIRoute = async ({ request }) => {
  let body: SubscribePayload;
  try {
    body = (await request.json()) as SubscribePayload;
  } catch {
    return Response.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const source = typeof body.source === 'string' ? body.source : 'home-lead-magnet';

  if (!EMAIL_REGEX.test(email)) {
    return Response.json(
      { error: 'Por favor ingresá un correo válido (ejemplo: vos@tumarca.com).' },
      { status: 400 }
    );
  }

  const brevoKey = getSecret('BREVO_API_KEY');
  const rawListId = getSecret('BREVO_LIST_ID');
  const listId = rawListId ? Number(rawListId) : undefined;
  const freeSample = resolveFreeSampleDelivery();

  // 1. Registrar contacto en Brevo si hay API key configurada
  if (brevoKey) {
    try {
      const contactRes = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': brevoKey,
        },
        body: JSON.stringify({
          email,
          updateEnabled: true,
          ...(listId && Number.isFinite(listId) ? { listIds: [listId] } : {}),
          attributes: { SOURCE: source },
        }),
      });

      // 201 created, 204 updated
      if (!contactRes.ok && contactRes.status !== 204) {
        const detail = await contactRes.text();
        console.warn('[leads-subscribe] Brevo contacts warning:', contactRes.status, detail);
      }
    } catch (error) {
      console.error('[leads-subscribe] Error conectando con Brevo:', error);
    }
  }

  // 2. Enviar correo con el enlace de la muestra gratuita (o simular en Modo Demo)
  const mailResult = await sendTemplateDeliveryEmail({
    toEmail: email,
    entries: [freeSample],
    isFreeSample: true,
  });

  if (!mailResult.sent) {
    return Response.json(
      { error: 'No pudimos enviar el correo en este momento. Probá nuevamente en un minuto.' },
      { status: 502 }
    );
  }

  const isDemo = mailResult.provider === 'demo';
  return Response.json({
    ok: true,
    demo: isDemo,
    email,
    provider: mailResult.provider,
    message: isDemo
      ? `¡Listo! En modo demo simulamos el envío de Calma Diaria a ${email}.`
      : `¡Listo! Ya enviamos el acceso directo de Calma Diaria a ${email}. Revisá tu bandeja de entrada o promociones.`,
  });
};
