import { ProductsPageContent } from '@/features/products/components/products-page-content';

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const params = await searchParams;
  return (
    <ProductsPageContent
      key={`${params.search ?? ''}:${params.category ?? ''}`}
      initialSearch={params.search?.trim() ?? ''}
      initialCategory={params.category ?? ''}
    />
  );
}
