export type Order = { name: string; phone: string; mode: 'Entrega' | 'Retirada'; address: string; payment: string; notes: string };
export function validate(o: Order) {
  if (o.name.trim().length < 2) return 'Informe seu nome.';
  if (o.phone.replace(/\D/g, '').length < 10) return 'Informe o telefone com DDD.';
  if (o.mode === 'Entrega' && o.address.trim().length < 8) return 'Informe o endereço completo.';
  return '';
}
