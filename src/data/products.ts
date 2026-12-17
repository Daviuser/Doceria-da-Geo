import type { Product } from '@/types';
export const categories = [
  { id: 'personalizados', name: 'Personalizados' },
  { id: 'tradicionais', name: 'Tabela de doces' },
  { id: 'finos', name: 'Doces finos' },
];
// [imagem, preço em reais, nome legível na arte (opcional), observação de revisão]
type Row = [string, number, string?, string?];
const unit = 'Confirmar o que o preço inclui (unidade, cento etc.).';
function build(category: string, sheet: string, label: string, rows: Row[], review?: string): Product[] {
  return rows.map(([n, price, name, note], i) => ({
    id: `${sheet}-${n}`, category, image: `/images/${sheet}-${n}.webp`,
    name: name ?? `${label} ${i + 1}`, available: true,
    pricing: { mode: 'unit', cents: price * 100 },
    review: note ?? review ?? (name ? undefined : 'Nome não informado na arte.'),
  }));
}
export const products: Product[] = [
  ...build('personalizados', 'personalizados-a', 'Personalizado A', [['1', 12], ['2', 18, 'Bolo no palito'], ['3', 8, 'Quadrinho com nome', 'Confirmar grafia do nome.'], ['4', 15, 'Maçã trufada'], ['5', 20], ['6', 15, 'Cupcake decorado']]),
  ...build('personalizados', 'personalizados-b', 'Personalizado B', [['1', 8], ['2', 4, 'Cupcake simples'], ['3', 3, 'Trufa personalizada', 'Arte diz "grande" por R$ 3, e há outra trufa grande por R$ 8. Confirmar.'], ['4', 15, 'Cupcake com flores', 'Na arte consta apenas "Cupcake".'], ['5', 12], ['6', 8, 'Trufa grande personalizada']]),
  ...build('personalizados', 'personalizados-c', 'Personalizado C', [['1', 18], ['2', 20, 'Bolo no palito decorado', 'Na arte consta "Bolo no palito".'], ['3', 8], ['4', 18], ['5', 8], ['6', 5, 'Donuts']]),
  ...build('tradicionais', 'tradicionais', 'Seleção de doces', [['1', 140], ['2', 160], ['3', 140], ['4', 150], ['5', 130], ['6', 130, 'Doces de leite Ninho', unit]], unit),
  ...build('finos', 'finos', 'Doce fino', [['1', 160], ['2', 160], ['3', 180], ['4', 160], ['5', 150], ['6', 160]], unit),
];
