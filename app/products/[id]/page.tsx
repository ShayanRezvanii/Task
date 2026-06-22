import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import ProductImage from "@/components/products/ProductImage";
import { fetchProductById } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchProductById(id);
  return { title: product ? `${product.name} | ProductHub` : "Product not found | ProductHub" };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await fetchProductById(id);

  if (!product) {
    notFound();
  }

  const categoryLabel = CATEGORIES.find((c) => c.value === product.category)?.label ?? product.category;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <Link href="/products" className="mb-6 inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-900">
        ← Back to products
      </Link>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <ProductImage category={product.category} name={product.name} />

        <div className="flex flex-col gap-4">
          <div>
            <Badge category={product.category} label={categoryLabel} />
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">{product.name}</h1>
          </div>

          <p className="text-2xl font-semibold text-brand-600">{formatPrice(product.price)}</p>

          <p className="leading-relaxed text-slate-600">{product.description}</p>

          <dl className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-4 text-sm">
            <div>
              <dt className="text-slate-500">Stock</dt>
              <dd className="font-medium text-slate-900">{product.stock} units</dd>
            </div>
            <div>
              <dt className="text-slate-500">Added on</dt>
              <dd className="font-medium text-slate-900">{formatDate(product.createdAt)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
