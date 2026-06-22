import type { Metadata } from "next";
import ProductForm from "@/components/products/ProductForm";

export const metadata: Metadata = {
  title: "Add Product | ProductHub",
};

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold text-slate-900">Add a new product</h1>
      <p className="mt-1 text-sm text-slate-500">Fill in the details below to add it to the catalog.</p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <ProductForm />
      </div>
    </div>
  );
}
