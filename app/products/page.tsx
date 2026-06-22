import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import { fetchProducts } from "@/lib/api";
import type { ProductFilters as Filters } from "@/lib/types";

export const metadata: Metadata = {
  title: "Products | ProductHub",
};

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  const filters: Filters = {
    search: params.search,
    category: (params.category as Filters["category"]) ?? "all",
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    sort: (params.sort as Filters["sort"]) ?? "newest",
  };

  const products = await fetchProducts(filters);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Products</h1>
          <p className="text-sm text-slate-500">{products.length} item{products.length === 1 ? "" : "s"}</p>
        </div>
        <Button href="/products/new">Add Product</Button>
      </div>

      <ProductFilters />
      <ProductGrid products={products} />
    </div>
  );
}
