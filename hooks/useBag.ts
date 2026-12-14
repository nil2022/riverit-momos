'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { PRODUCTS } from '@/lib/products';

export type CartState = Record<number, number>;

const STORAGE_KEY = 'momo-cart';
const CART_EVENT = 'momo-cart-change';
const EMPTY_SNAPSHOT = '{}';

function parseCart(raw: string): CartState {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    const valid: CartState = {};
    for (const [k, v] of Object.entries(parsed)) {
      const id = Number(k);
      const qty = Number(v);
      if (
        Number.isInteger(id) &&
        id >= 0 &&
        id < PRODUCTS.length &&
        Number.isInteger(qty) &&
        qty > 0
      ) {
        valid[id] = qty;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function subscribe(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

function writeCart(next: CartState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function useBag() {
  const rawCart = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const cart = useMemo(() => parseCart(rawCart), [rawCart]);

  const addItem = useCallback(
    (productId: number) => {
      const current = parseCart(getSnapshot());
      writeCart({
        ...current,
        [productId]: (current[productId] || 0) + 1,
      });
    },
    []
  );

  const changeItem = useCallback((productId: number, delta: number) => {
    const current = parseCart(getSnapshot());
    const nextQty = (current[productId] || 0) + delta;
    if (nextQty <= 0) {
      const next = { ...current };
      delete next[productId];
      writeCart(next);
    } else {
      writeCart({ ...current, [productId]: nextQty });
    }
  }, []);

  const totalCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const product = PRODUCTS[Number(id)];
        return product ? sum + product.price * qty : sum;
      }, 0),
    [cart]
  );

  return {
    cart,
    addItem,
    changeItem,
    totalCount,
    subtotal,
  };
}
