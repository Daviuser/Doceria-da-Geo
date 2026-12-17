// Preencha com dados confirmados pela loja. Nada aqui foi inventado.
export const store = {
  name: 'Doceria da Geo',
  whatsapp: '', // ex.: 55DDDNUMERO, só dígitos
  delivery: true, pickup: true, // confirmar disponibilidade
  deliveryFeeCents: null as number | null,
  payments: [] as string[], // ex.: ['Pix', 'Dinheiro']
  open: true,
};
