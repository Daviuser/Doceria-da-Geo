'use client';
import { useEffect, useState } from 'react';
import { minQty, validGrams } from '@/lib/pricing';
import type { CartItem, Product } from '@/types';
const KEY = 'geo-cart';
export function useCart(products: Product[]) {
  const [items, set] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved: CartItem[] = JSON.parse(localStorage.getItem(KEY) ?? '[]');
      set(saved.filter(i => { const p = products.find(x => x.id === i.id); return p?.available && validGrams(p.pricing, i.grams) && Number.isInteger(i.qty) && i.qty >= minQty(p); }));
    } catch {}
    setReady(true);
  }, [products]);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items, ready]);
  const add = (p: Product, qty: number, grams?: number) => {
    if (!p.available || !validGrams(p.pricing, grams) || qty < minQty(p)) return;
    const key = `${p.id}:${grams ?? ''}`;
    set(a => a.some(i => i.key === key) ? a.map(i => i.key === key ? { ...i, qty: Math.min(999, i.qty + qty) } : i) : [...a, { key, id: p.id, grams, qty }]);
  };
  const change = (key: string, qty: number) => set(a => a.flatMap(i => i.key !== key ? [i] : qty < minQty(products.find(p => p.id === i.id)!) ? [] : [{ ...i, qty: Math.min(999, qty) }]));
  return { items, add, change };
}
