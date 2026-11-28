import Link from 'next/link';
import { Product, Category, ApiResponse } from '@/types/product';
import CategoryFilter from '@/components/CategoryFilter';
import ProductImage from '@/components/ProductImage';
import { API_URL, formatPrice, formatSku } from '@/lib/api';
import { serverAuthHeader } from '@/lib/auth-server';

async function getList<T>(path: string): Promise<T[]> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      cache: 'no-store',
      headers: await serverAuthHeader(),
    });

    if (!res.ok) return [];

    const data: ApiResponse<T[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error(`Error fetching ${path}:`, error);
    return [];
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ denegado?: string; categoria?: string }>;
}) {
  const { denegado, categoria } = await searchParams;
  const selected = Number(categoria) || undefined;
  const [products, categories] = await Promise.all([
    getList<Product>(selected ? `/products?category=${selected}` : '/products'),
    getList<Category>('/categories'),
  ]);

  return (
    <div className="shell py-12">
      {denegado && (
        <p role="alert" className="notice mb-6">
          Tu rol no tiene acceso a esa página.
        </p>
      )}

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="title">Productos</h1>
        <p className="eyebrow">{products.length} {selected ? 'en esta categoría' : 'en catálogo'}</p>
      </header>

      <CategoryFilter categories={categories} selected={selected} />

      {products.length === 0 ? (
        <div className="sheet py-12 text-center">
          <p className="text-muted">No hay productos disponibles</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 border-t-2 border-l-2 border-ink sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id} className="border-r-2 border-b-2 border-ink bg-sheet">
              <Link
                href={`/products/${product.id}`}
                className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-ink hover:text-sheet"
              >
                <ProductImage src={product.imageUrl} />
                <span className="eyebrow group-hover:text-rule">
                  {formatSku(product.id)}
                  {product.category && ` · ${product.category.nombre}`}
                </span>
                <h2 className="text-2xl leading-tight font-bold">{product.nombre}</h2>
                {product.descripcion && (
                  <p className="line-clamp-2 text-sm text-muted group-hover:text-rule">
                    {product.descripcion}
                  </p>
                )}
                <p className="mt-auto pt-3">
                  <span className="price-tag text-lg">{formatPrice(product.precio)}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
