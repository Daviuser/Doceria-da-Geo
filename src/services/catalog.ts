import { categories, products } from '@/data/products';
// Troque esta camada por consultas Prisma quando o banco for ativado.
export async function getCatalog() { return { categories, products }; }
