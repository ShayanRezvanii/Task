import Button from "@/components/ui/Button";

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-4 py-16 text-center sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold text-slate-900">Product not found</h1>
      <p className="text-sm text-slate-500">The product you are looking for does not exist or was removed.</p>
      <Button href="/products" className="mt-2">
        Back to products
      </Button>
    </div>
  );
}
