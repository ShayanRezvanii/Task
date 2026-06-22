import { NextRequest, NextResponse } from "next/server";
import { createProduct, getAllProducts } from "@/lib/db";
import type { ProductFilters } from "@/lib/types";
import { createProductSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const filters: ProductFilters = {
    search: params.get("search") ?? undefined,
    category: (params.get("category") as ProductFilters["category"]) ?? "all",
    minPrice: params.get("minPrice") ? Number(params.get("minPrice")) : undefined,
    maxPrice: params.get("maxPrice") ? Number(params.get("maxPrice")) : undefined,
    sort: (params.get("sort") as ProductFilters["sort"]) ?? "newest",
  };

  const products = getAllProducts(filters);
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }

  const parsed = createProductSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "Invalid product data" },
      { status: 400 },
    );
  }

  const product = createProduct(parsed.data);
  return NextResponse.json(product, { status: 201 });
}
