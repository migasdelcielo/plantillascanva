import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { getTemplateById } from '../../../data/templates';

export const prerender = false;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface CheckoutPayload {
  ids?: unknown;
  email?: unknown;
}

export const POST: APIRoute = async ({ request, url }) => {
  let body: CheckoutPayload;
  try {
    body = (await request.json()) as CheckoutPayload;
  } catch {
    return Response.json({ error: 'Cuerpo JSON inválido.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!EMAIL_REGEX.test(email)) {
    return Response.json(
      { error: 'Ingresá un correo válido para enviarte tus plantillas.' },
      { status: 400 }
    );
  }

  const rawIds = Array.isArray(body.ids) ? body.ids : [];
  const uniqueIds = [...new Set(rawIds.filter((id): id is string => typeof id === 'string'))];
  if (uniqueIds.length === 0) {
    return Response.json({ error: 'El carrito está vacío.' }, { status: 400 });
  }

  // Recalcular siempre precios reales en ARS desde el servidor (nunca confiar en el cliente).
  const verifiedItems = [];
  for (const id of uniqueIds) {
    const tpl = getTemplateById(id);
    if (!tpl || tpl.isFree || tpl.priceArs <= 0) continue;
    verifiedItems.push(tpl);
  }

  if (verifiedItems.length === 0) {
    return Response.json(
      { error: 'No se encontraron plantillas pagas válidas para cobrar.' },
      { status: 400 }
    );
  }

  const totalArs = verifiedItems.reduce((sum, item) => sum + item.priceArs, 0);
  const accessToken = getSecret('MP_ACCESS_TOKEN');
  const origin = url.origin;

  // Modo Demo cuando todavía no se cargó MP_ACCESS_TOKEN en Cloudflare
  if (!accessToken) {
    return Response.json({
      demo: true,
      totalArs,
      itemCount: verifiedItems.length,
      redirectUrl: `/gracias?demo=mp&email=${encodeURIComponent(email)}`,
      message: 'Modo Demo activo: simulando redirección a Mercado Pago.',
    });
  }

  const externalReference = JSON.stringify({
    email,
    ids: verifiedItems.map((item) => item.id),
  });

  try {
    const mpResponse = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: verifiedItems.map((item) => ({
          id: item.id,
          title: item.title,
          quantity: 1,
          currency_id: 'ARS',
          unit_price: item.priceArs,
        })),
        payer: { email },
        external_reference: externalReference,
        back_urls: {
          success: `${origin}/gracias`,
          pending: `${origin}/checkout/pendiente`,
          failure: `${origin}/checkout/pendiente?estado=rechazado`,
        },
        auto_return: 'approved',
        notification_url: `${origin}/api/webhooks/mercadopago`,
        statement_descriptor: 'ARICANVAS',
      }),
    });

    if (!mpResponse.ok) {
      const detail = await mpResponse.text();
      console.error('[mp-checkout] Error creando preferencia:', mpResponse.status, detail);
      return Response.json(
        { error: 'No pudimos iniciar el checkout de Mercado Pago. Intentá nuevamente o usá transferencia.' },
        { status: 502 }
      );
    }

    const data = (await mpResponse.json()) as {
      id?: string;
      init_point?: string;
      sandbox_init_point?: string;
    };

    const redirectUrl = data.init_point ?? data.sandbox_init_point;
    if (!redirectUrl) {
      return Response.json(
        { error: 'Mercado Pago no devolvió una URL de pago válida.' },
        { status: 502 }
      );
    }

    return Response.json({
      demo: false,
      preferenceId: data.id,
      totalArs,
      redirectUrl,
    });
  } catch (error) {
    console.error('[mp-checkout] Excepción:', error);
    return Response.json(
      { error: 'Error de conexión al generar el pago. Probá nuevamente en unos segundos.' },
      { status: 502 }
    );
  }
};
