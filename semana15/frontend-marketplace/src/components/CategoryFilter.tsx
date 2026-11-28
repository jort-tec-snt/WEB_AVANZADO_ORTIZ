import Link from 'next/link';
import { Category } from '@/types/product';

export default function CategoryFilter({
  categories,
  selected,
}: {
  categories: Category[];
  selected?: number;
}) {
  const options = [{ id: undefined, nombre: 'Todas' }, ...categories];

  return (
    <nav aria-label="Filtrar por categoría" className="mb-8 flex flex-wrap gap-2">
      {options.map(({ id, nombre }) => (
        <Link
          key={nombre}
          href={id ? `/?categoria=${id}` : '/'}
          aria-current={id === selected ? 'page' : undefined}
          className={id === selected ? 'btn-primary' : 'btn-ghost'}
        >
          {nombre}
        </Link>
      ))}
    </nav>
  );
}
