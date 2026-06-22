"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Spinner from "@/components/ui/Spinner";
import Textarea from "@/components/ui/Textarea";
import { createProductRequest } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import { createProductSchema } from "@/lib/validation";

type FieldErrors = Partial<Record<"name" | "description" | "price" | "category" | "stock", string>>;

export default function ProductForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const formData = new FormData(event.currentTarget);
    const raw = {
      name: formData.get("name"),
      description: formData.get("description"),
      price: formData.get("price"),
      category: formData.get("category"),
      stock: formData.get("stock"),
    };

    const parsed = createProductSchema.safeParse(raw);

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const product = await createProductRequest(parsed.data);
      router.push(`/products/${product.id}`);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Something went wrong");
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input id="name" name="name" label="Product name" placeholder="e.g. Wireless Mouse" error={errors.name} />
      <Textarea
        id="description"
        name="description"
        label="Description"
        rows={4}
        placeholder="Briefly describe the product"
        error={errors.description}
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Input id="price" name="price" type="number" step="0.01" min={0} label="Price (USD)" error={errors.price} />
        <Input id="stock" name="stock" type="number" min={0} label="Stock quantity" error={errors.stock} />
        <Select id="category" name="category" label="Category" defaultValue="" error={errors.category}>
          <option value="" disabled>
            Select a category
          </option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </Select>
      </div>

      {formError && <p className="text-sm text-red-600">{formError}</p>}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner />}
          {isSubmitting ? "Saving..." : "Save product"}
        </Button>
        <Button type="button" variant="secondary" href="/products">
          Cancel
        </Button>
      </div>
    </form>
  );
}
