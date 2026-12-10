import { getSecret } from 'astro:env/server';
import type { VaultEntry } from './delivery-vault';

export interface MailSendResult {
  sent: boolean;
  provider: 'brevo' | 'resend' | 'demo';
  messageId?: string;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildDeliveryEmailHtml(params: {
  recipientEmail: string;
  entries: VaultEntry[];
  isFreeSample?: boolean;
}): string {
  const heading = params.isFreeSample
    ? 'Tu regalo de AriCanvas ya está listo'
    : '¡Gracias por tu compra en AriCanvas!';
  const intro = params.isFreeSample
    ? 'Acá tenés el acceso directo a tu planner semanal ilustrado. Hacé clic en el botón para abrir una copia editable en tu cuenta gratuita de Canva.'
    : 'Tu pago fue acreditado. Hacé clic en cada plantilla para guardar una copia privada en tu propia cuenta de Canva (no caduca nunca).';

  const itemsHtml = params.entries
    .map(
      (entry) => `
      <tr>
        <td style="padding:16px 20px;border:1px solid #EADEC4;border-radius:12px;background:#FFFDF7;">
          <p style="margin:0 0 8px;font-family:Georgia,serif;font-size:18px;color:#2B1416;font-weight:600;">
            ${escapeHtml(entry.title)}
          </p>
          <a href="${escapeHtml(entry.canvaUrl)}"
             style="display:inline-block;padding:10px 18px;background:#790C12;color:#FFF7E1;text-decoration:none;border-radius:999px;font-family:sans-serif;font-size:13px;font-weight:600;">
            Abrir plantilla en Canva →
          </a>
        </td>
      </tr>
      <tr><td style="height:10px;"></td></tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background:#FFF7E1;color:#2B1416;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;">
      <tr>
        <td style="padding:24px;background:#790C12;color:#FFF7E1;border-radius:16px 16px 0 0;text-align:center;">
          <span style="font-family:Georgia,serif;font-size:26px;font-weight:600;">Ari<em>Canvas</em></span>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 24px;background:#FFFDF7;border:1px solid #EADEC4;border-top:0;border-radius:0 0 16px 16px;">
          <h1 style="margin:0 0 12px;font-family:Georgia,serif;font-size:24px;color:#2B1416;">${heading}</h1>
          <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#6E5254;">${intro}</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            ${itemsHtml}
          </table>
          <p style="margin:20px 0 0;font-size:12px;line-height:1.5;color:#8C6D70;">
            Enviado a ${escapeHtml(params.recipientEmail)}. Si tenés cualquier duda al abrir tu plantilla en Canva, respondé este correo.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/**
 * Envía el correo de entrega digital vía Brevo o Resend usando `fetch` nativo (100% Edge-compatible).
 * Si no hay API keys configuradas, responde limpiamente en Modo Demo.
 */
export async function sendTemplateDeliveryEmail(params: {
  toEmail: string;
  entries: VaultEntry[];
  subject?: string;
  isFreeSample?: boolean;
}): Promise<MailSendResult> {
  const brevoKey = getSecret('BREVO_API_KEY');
  const resendKey = getSecret('RESEND_API_KEY');
  const fromEmail = getSecret('MAIL_FROM_EMAIL') ?? 'hola@aricanvas.com';
  const fromName = getSecret('MAIL_FROM_NAME') ?? 'AriCanvas';

  const subject =
    params.subject ??
    (params.isFreeSample
      ? 'Tu muestra gratuita de AriCanvas ya está lista'
      : 'Tus plantillas de AriCanvas — Acceso inmediato');
  const htmlContent = buildDeliveryEmailHtml({
    recipientEmail: params.toEmail,
    entries: params.entries,
    isFreeSample: params.isFreeSample,
  });

  if (brevoKey) {
    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': brevoKey,
        },
        body: JSON.stringify({
          sender: { name: fromName, email: fromEmail },
          to: [{ email: params.toEmail }],
          subject,
          htmlContent,
        }),
      });
      if (!response.ok) {
        const errBody = await response.text();
        return { sent: false, provider: 'brevo', error: `Brevo ${response.status}: ${errBody}` };
      }
      const data = (await response.json().catch(() => ({}))) as { messageId?: string };
      return { sent: true, provider: 'brevo', messageId: data.messageId };
    } catch (error) {
      return {
        sent: false,
        provider: 'brevo',
        error: error instanceof Error ? error.message : 'Error de red con Brevo',
      };
    }
  }

  if (resendKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: `${fromName} <${fromEmail}>`,
          to: [params.toEmail],
          subject,
          html: htmlContent,
        }),
      });
      if (!response.ok) {
        const errBody = await response.text();
        return { sent: false, provider: 'resend', error: `Resend ${response.status}: ${errBody}` };
      }
      const data = (await response.json().catch(() => ({}))) as { id?: string };
      return { sent: true, provider: 'resend', messageId: data.id };
    } catch (error) {
      return {
        sent: false,
        provider: 'resend',
        error: error instanceof Error ? error.message : 'Error de red con Resend',
      };
    }
  }

  // Modo Demo cuando no hay claves configuradas
  return { sent: true, provider: 'demo', messageId: `demo-${Date.now()}` };
}
