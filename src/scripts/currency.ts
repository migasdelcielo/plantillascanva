/**
 * Store global de moneda (ARS / USD) para AriCanvas.
 *
 * - Persiste la preferencia en localStorage.
 * - Sincroniza componentes mediante el evento `currency:updated`.
 * - Si no hay preferencia guardada, detecta Argentina por zona horaria o idioma.
 * - Hidrata automáticamente cualquier nodo `[data-price-ars][data-price-usd]` de la página.
 */

export type Currency = 'ARS' | 'USD';

export interface CurrencyUpdatedDetail {
  currency: Currency;
}

export interface DualPrice {
  ars: number;
  usd: number;
}

const CURRENCY_STORAGE_KEY = 'aricanvas_currency_v1';
export const DEFAULT_CURRENCY: Currency = 'USD';

function isCurrency(value: unknown): value is Currency {
  return value === 'ARS' || value === 'USD';
}

export function detectCurrency(): Currency {
  if (typeof window === 'undefined') return DEFAULT_CURRENCY;
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    if (timeZone.startsWith('America/Argentina') || timeZone === 'America/Buenos_Aires') {
      return 'ARS';
    }
  } catch {
    // Intl no disponible: seguimos con el idioma
  }
  const languages = [navigator.language, ...(navigator.languages ?? [])]
    .filter(Boolean)
    .map((lang) => lang.toLowerCase());
  if (languages.some((lang) => lang.includes('es-ar'))) return 'ARS';
  return 'USD';
}

export function getCurrency(): Currency {
  if (typeof window === 'undefined') return DEFAULT_CURRENCY;
  try {
    const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (isCurrency(stored)) return stored;
  } catch {
    // localStorage bloqueado (modo privado estricto)
  }
  return detectCurrency();
}

export function setCurrency(currency: Currency): void {
  if (typeof window === 'undefined' || !isCurrency(currency)) return;
  try {
    window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Ignorar errores de cuota
  }
  emitCurrencyUpdated(currency);
}

export function emitCurrencyUpdated(currency: Currency = getCurrency()): void {
  if (typeof window === 'undefined') return;
  document.documentElement.dataset.currency = currency;
  applyCurrencyToDom(currency);
  window.dispatchEvent(
    new CustomEvent<CurrencyUpdatedDetail>('currency:updated', { detail: { currency } })
  );
}

const arsFormatter = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });
const usdFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Formatea un monto según la moneda.
 * Ejemplos: formatPrice(14900, 'ARS') → "$14.900 ARS" · formatPrice(12, 'USD') → "US$ 12"
 */
export function formatPrice(amount: number, currency: Currency): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  if (currency === 'ARS') return `$${arsFormatter.format(Math.round(safe))} ARS`;
  return `US$ ${usdFormatter.format(safe)}`;
}

export function pickPrice(price: DualPrice, currency: Currency = getCurrency()): number {
  return currency === 'ARS' ? price.ars : price.usd;
}

/**
 * Recorre el DOM y reemplaza el texto de los nodos con precios duales.
 * Uso en markup: <span data-price-ars="28900" data-price-usd="24"></span>
 * Nodos con `data-currency-only="ARS|USD"` se muestran solo en esa moneda.
 */
export function applyCurrencyToDom(currency: Currency = getCurrency(), root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-price-ars][data-price-usd]').forEach((node) => {
    const ars = Number(node.dataset.priceArs);
    const usd = Number(node.dataset.priceUsd);
    node.textContent = formatPrice(currency === 'ARS' ? ars : usd, currency);
  });
  root.querySelectorAll<HTMLElement>('[data-currency-only]').forEach((node) => {
    node.hidden = node.dataset.currencyOnly !== currency;
  });
  root.querySelectorAll<HTMLElement>('[data-currency-option]').forEach((node) => {
    const isActive = node.dataset.currencyOption === currency;
    node.setAttribute('aria-pressed', String(isActive));
    node.dataset.active = String(isActive);
  });
}

// Sincronización entre pestañas
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === CURRENCY_STORAGE_KEY) emitCurrencyUpdated();
  });
}
