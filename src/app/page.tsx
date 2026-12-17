import { Menu } from '@/components/catalog/Menu';
import { getCatalog } from '@/services/catalog';
export default async function Page() { return <Menu {...await getCatalog()} />; }
