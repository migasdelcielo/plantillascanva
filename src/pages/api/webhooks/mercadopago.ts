import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { resolveVaultEntries } from '../../../server/delivery-vault';
import { sendTemplateDeliveryEmail } from '../../../server/mailer';

export const prerender = false;

interface MpPaymentResponse {
  id?: number | string;
  status?: string;
  external_reference?: string;
  payer?: { email?: string };
}

function parseExternalReference(raw: string | undefined): { email?: string; ids: string[] } {
  if (!raw) return { ids: [] };
  try {
    const parsed = JSON.parse(raw) as { email?: unknown; ids?: unknown };
    const email = typeof parsed.email === 'string' ? parsed.email : undefined;
    const ids = Array.isArray(parsed.ids)
      ? parsed.ids.filter((id): id is string => typeof id === 'string')
      : [];
    return { email, ids };
  } catch {
    return { ids: [] };
  }
}

export const POST: APIRoute = async ({ request, url }) => {
  const accessToken = getSecret('MP_ACCESS_TOKEN');
  const webhookSecret = getSecret('MP_WEBHOOK_SECRET');

  // Si hay secreto configurado, verificamos la presencia del header de firma de Mercado Pago
  // (en producción podés validar el HMAC SHA-256 con Web Crypto `crypto.subtle`).
  if (webhookSecret && !request.headers.get('x-signature')) {
    return Response.json({ error: 'Firma de webhook ausente.' }, { status: 401 });
  }

  let body: { type?: string; topic?: string; data?: { id?: string | number } } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    // Mercado Pago también puede enviar notificaciones con query params sin body JSON
  }

  const topic = body.type ?? body.topic ?? url.searchParams.get('topic') ?? url.searchParams.get('type');
  const paymentId = body.data?.id ?? url.searchParams.get('data.id') ?? url.searchParams.get('id');

  if (!accessToken) {
    return Response.json({
      received: true,
      demo: true,
      message: 'Webhook recibido en Modo Demo (sin MP_ACCESS_TOKEN configurado).',
    });
  }

  if (topic !== 'payment' || !paymentId) {
    return Response.json({ received: true, ignored: true });
  }

  try {
    const paymentRes = await fetch(`https://api.mercadopago.com/v1/payments/${encodeURIComponent(String(paymentId))}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!paymentRes.ok) {
      return Response.json({ error: 'No se pudo consultar el pago en Mercado Pago.' }, { status: 502 });
    }

    const payment = (await paymentRes.json()) as MpPaymentResponse;
    if (payment.status !== 'approved') {
      return Response.json({ received: true, status: payment.status ?? 'unknown' });
    }

    const ref = parseExternalReference(payment.external_reference);
    const recipientEmail = ref.email ?? payment.payer?.email;
    if (!recipientEmail || ref.ids.length === 0) {
      return Response.json({ received: true, delivered: false, reason: 'Sin email o ids asociados' });
    }

    const entries = resolveVaultEntries(ref.ids);
    const mailResult = await sendTemplateDeliveryEmail({
      toEmail: recipientEmail,
      entries,
    });

    return Response.json({
      received: true,
      delivered: mailResult.sent,
      provider: mailResult.provider,
    });
  } catch (error) {
    console.error('[mp-webhook] Error procesando notificación:', error);
    return Response.json({ error: 'Error interno procesando webhook.' }, { status: 500 });
  }
};
