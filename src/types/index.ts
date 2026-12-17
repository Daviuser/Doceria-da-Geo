export type Pricing =
  | { mode: 'unit'; cents: number; minQty?: number }
  | { mode: 'gram' | 'kg'; cents: number; min: number; max: number; step: number; default: number; custom?: boolean; minQty?: number }
  | { mode: 'options'; options: { grams: number; cents: number }[]; minQty?: number };
export type Product = { id: string; name: string; category: string; image: string; pricing: Pricing; promoCents?: number; description?: string; available: boolean; review?: string };
export type CartItem = { key: string; id: string; grams?: number; qty: number };
