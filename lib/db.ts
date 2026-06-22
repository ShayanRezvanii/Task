import type { CreateProductInput, Product, ProductFilters } from "./types";

declare global {
  var __productStore: Product[] | undefined;
}

function seed(): Product[] {
  const days = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();

  return [
    {
      id: "1",
      name: "Wireless Noise-Cancelling Headphones",
      description:
        "Over-ear headphones with active noise cancellation, 30-hour battery life, and quick USB-C charging.",
      price: 149.99,
      category: "electronics",
      stock: 24,
      createdAt: days(1),
    },
    {
      id: "2",
      name: "Mechanical Keyboard",
      description: "Hot-swappable mechanical keyboard with tactile switches and per-key RGB lighting.",
      price: 89.0,
      category: "electronics",
      stock: 13,
      createdAt: days(3),
    },
    {
      id: "3",
      name: "Organic Cotton T-Shirt",
      description: "Breathable, pre-shrunk organic cotton t-shirt available in five colors.",
      price: 24.5,
      category: "clothing",
      stock: 80,
      createdAt: days(5),
    },
    {
      id: "4",
      name: "Slim Fit Denim Jacket",
      description: "Classic denim jacket with a modern slim fit and brushed interior lining.",
      price: 64.99,
      category: "clothing",
      stock: 32,
      createdAt: days(8),
    },
    {
      id: "5",
      name: "Ceramic Pour-Over Coffee Set",
      description: "Hand-glazed ceramic dripper and carafe set for slow, even coffee extraction.",
      price: 42.0,
      category: "home",
      stock: 18,
      createdAt: days(2),
    },
    {
      id: "6",
      name: "Linen Throw Pillow Cover",
      description: "Pre-washed linen cover with a hidden zip closure, machine washable.",
      price: 19.99,
      category: "home",
      stock: 56,
      createdAt: days(11),
    },
    {
      id: "7",
      name: "Atomic Habits",
      description: "A practical guide to building good habits and breaking bad ones.",
      price: 16.0,
      category: "books",
      stock: 41,
      createdAt: days(6),
    },
    {
      id: "8",
      name: "Designing Data-Intensive Applications",
      description: "An in-depth look at the principles behind reliable, scalable software systems.",
      price: 38.5,
      category: "books",
      stock: 9,
      createdAt: days(14),
    },
    {
      id: "9",
      name: "Adjustable Kettlebell",
      description: "Single kettlebell with adjustable weight plates from 10 to 40 lbs.",
      price: 119.0,
      category: "sports",
      stock: 7,
      createdAt: days(4),
    },
    {
      id: "10",
      name: "Trail Running Shoes",
      description: "Lightweight trail shoes with aggressive lug soles for technical terrain.",
      price: 109.99,
      category: "sports",
      stock: 22,
      createdAt: days(9),
    },
  ];
}

function getStore(): Product[] {
  if (!global.__productStore) {
    global.__productStore = seed();
  }
  return global.__productStore;
}

export function getAllProducts(filters: ProductFilters = {}): Product[] {
  const store = getStore();
  let result = [...store];

  if (filters.search) {
    const term = filters.search.trim().toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(term));
  }

  if (filters.category && filters.category !== "all") {
    result = result.filter((p) => p.category === filters.category);
  }

  if (filters.minPrice != null) {
    result = result.filter((p) => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice != null) {
    result = result.filter((p) => p.price <= filters.maxPrice!);
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    default:
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return result;
}

export function getProductById(id: string): Product | undefined {
  return getStore().find((p) => p.id === id);
}

export function createProduct(input: CreateProductInput): Product {
  const store = getStore();
  const product: Product = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };
  store.unshift(product);
  return product;
}
