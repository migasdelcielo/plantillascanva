import type { CanvaVersion } from '../data/templates';
import { getCurrency, type Currency } from './currency';

export interface CartItem {
  id: string;
  slug: string;
  title: string;
  priceArs: number;
  originalPriceArs?: number;
  priceUsd: number;
  originalPriceUsd?: number;
  lemonSqueezyUrl?: string;
  slidesCount: number;
  canvaVersion: CanvaVersion;
  coverImage: string;
}

export interface CartUpdatedDetail {
  items: CartItem[];
  count: number;
  currency: Currency;
  /** Subtotal en la moneda activa. */
  total: number;
  /** Ahorro frente a precios originales en la moneda activa. */
  savings: number;
}

/** Descuento aplicado al pagar por transferencia bancaria (solo ARS). */
export const BANK_TRANSFER_DISCOUNT = 0.1;

const CART_STORAGE_KEY = 'aricanvas_cart_v2';

function isValidCartItem(candidate: unknown): candidate is CartItem {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.slug === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.priceArs === 'number' &&
    typeof obj.priceUsd === 'number' &&
    typeof obj.slidesCount === 'number' &&
    (obj.canvaVersion === 'Gratis' || obj.canvaVersion === 'Pro') &&
    typeof obj.coverImage === 'string'
  );
}

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

export function itemPrice(item: CartItem, currency: Currency): number {
  return currency === 'ARS' ? item.priceArs : item.priceUsd;
}

export function itemOriginalPrice(item: CartItem, currency: Currency): number | undefined {
  return currency === 'ARS' ? item.originalPriceArs : item.originalPriceUsd;
}

export function getCartSummary(
  items: CartItem[] = getCart(),
  currency: Currency = getCurrency()
): CartUpdatedDetail {
  let total = 0;
  let savings = 0;
  for (const item of items) {
    const price = itemPrice(item, currency);
    const original = itemOriginalPrice(item, currency);
    total += price;
    if (typeof original === 'number' && original > price) savings += original - price;
  }
  return { items, count: items.length, currency, total, savings };
}

/** Total con 10% OFF por transferencia, redondeado a pesos enteros. */
export function getBankTransferTotal(totalArs: number): number {
  return Math.round(totalArs * (1 - BANK_TRANSFER_DISCOUNT));
}

function saveCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in private browsing
  }
  emitCartUpdated(items);
}

export function emitCartUpdated(items: CartItem[] = getCart()): void {
  if (typeof window === 'undefined') return;
  const detail = getCartSummary(items);
  window.dispatchEvent(new CustomEvent<CartUpdatedDetail>('cart:updated', { detail }));
}

export function openCartDrawer(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('cart:open'));
}

export function isInCart(id: string): boolean {
  return getCart().some((item) => item.id === id);
}

export function addToCart(
  newItem: CartItem,
  options: { openDrawer?: boolean } = { openDrawer: true }
): boolean {
  const current = getCart();
  const exists = current.some((item) => item.id === newItem.id);
  if (!exists) {
    saveCart([...current, newItem]);
  } else {
    emitCartUpdated(current);
  }
  if (options.openDrawer !== false) {
    openCartDrawer();
  }
  return !exists;
}

export function removeFromCart(id: string): void {
  const next = getCart().filter((item) => item.id !== id);
  saveCart(next);
}

export function clearCart(): void {
  saveCart([]);
}

// Keep multiple browser tabs synchronized and recompute totals when currency changes
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === CART_STORAGE_KEY) {
      emitCartUpdated();
    }
  });
  window.addEventListener('currency:updated', () => emitCartUpdated());
}
