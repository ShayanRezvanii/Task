import type { CreateProductInput, Product, ProductFilters } from "./types";

function getBaseUrl() {
  if (typeof window !== "undefined") return "";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

function buildQuery(filters: ProductFilters) {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.category && filters.category !== "all") params.set("category", filters.category);
  if (filters.minPrice != null) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice != null) params.set("maxPrice", String(filters.maxPrice));
  if (filters.sort) params.set("sort", filters.sort);
  return params.toString();
}

export async function fetchProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const query = buildQuery(filters);
  const res = await fetch(`${getBaseUrl()}/api/products${query ? `?${query}` : ""}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to load products");
  }

  return res.json();
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const res = await fetch(`${getBaseUrl()}/api/products/${id}`, { cache: "no-store" });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load product");

  return res.json();
}

export async function createProductRequest(input: CreateProductInput): Promise<Product> {
  const res = await fetch(`${getBaseUrl()}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? "Failed to create product");
  }

  return res.json();
}
