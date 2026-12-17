import { store } from '@/config/store';
import { brl, unitCents } from '@/lib/pricing';
import type { CartItem, Product } from '@/types';
import type { Order } from '@/validators/order';
export function message(o: Order, items: CartItem[], products: Product[]) {
  let total = 0;
  const lines = items.map(i => {
    const p = products.find(x => x.id === i.id)!;
    const u = unitCents(p, i.grams); total += u * i.qty;
    return `• ${i.qty}x ${p.name}${i.grams ? ` (${i.grams}g cada, ${i.grams * i.qty}g)` : ''} [ref. ${p.id}]\n  ${brl(u)} cada = ${brl(u * i.qty)}`;
  });
  const fee = o.mode === 'Entrega' ? store.deliveryFeeCents : null;
  return [`*Pedido – ${store.name}*`, `Cliente: ${o.name}`, `Telefone: ${o.phone}`, '', ...lines, '',
    fee !== null ? `Taxa de entrega: ${brl(fee)}` : o.mode === 'Entrega' ? 'Taxa de entrega: a combinar' : '',
    `*Total: ${brl(total + (fee ?? 0))}*`, `Pagamento: ${o.payment || 'a combinar'}`, `Recebimento: ${o.mode}`,
    o.mode === 'Entrega' ? `Endereço: ${o.address}` : '', o.notes ? `Observações: ${o.notes}` : ''].filter((l, n, a) => l || a[n - 1]).join('\n');
}
