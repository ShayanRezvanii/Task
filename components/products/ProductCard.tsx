import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { CATEGORIES } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const categoryLabel = CATEGORIES.find((c) => c.value === product.category)?.label ?? product.category;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
    >
      <ProductImage category={product.category} name={product.name} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 font-medium text-slate-900 group-hover:text-brand-600">
            {product.name}
          </h3>
        </div>
        <Badge category={product.category} label={categoryLabel} />
        <p className="line-clamp-2 text-sm text-slate-500">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-semibold text-slate-900">{formatPrice(product.price)}</span>
          <span className="text-xs text-slate-500">{product.stock} in stock</span>
        </div>
      </div>
    </Link>
  );
}
