import type { Pricing, Product } from '@/types';
export const brl = (c: number) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const minQty = (p: Product) => p.pricing.minQty ?? 1;
export const defaultGrams = (r: Pricing) => r.mode === 'unit' ? undefined : r.mode === 'options' ? r.options[0]?.grams : r.default;
export function validGrams(r: Pricing, g?: number) {
  if (r.mode === 'unit') return g === undefined;
  if (g === undefined || !(g > 0)) return false;
  if (r.mode === 'options') return r.options.some(o => o.grams === g);
  return g >= r.min && g <= r.max && (r.custom || (g - r.min) % r.step === 0);
}
/** Preço unitário em centavos inteiros. Em 'gram', cents pode ser fracionário (preço por grama). */
export function unitCents(p: Product, g?: number) {
  const r = p.pricing;
  if (r.mode === 'unit') return p.promoCents ?? r.cents;
  if (r.mode === 'options') return r.options.find(o => o.grams === g)?.cents ?? 0;
  const c = p.promoCents ?? r.cents;
  return Math.round(r.mode === 'gram' ? c * (g ?? 0) : (c * (g ?? 0)) / 1000);
}
