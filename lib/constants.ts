import type { Category } from "./types";

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "electronics", label: "Electronics" },
  { value: "clothing", label: "Clothing" },
  { value: "home", label: "Home" },
  { value: "books", label: "Books" },
  { value: "sports", label: "Sports" },
];

export const CATEGORY_STYLES: Record<Category, { badge: string; gradient: string }> = {
  electronics: {
    badge: "bg-blue-50 text-blue-700 ring-blue-600/20",
    gradient: "from-blue-400 to-indigo-500",
  },
  clothing: {
    badge: "bg-pink-50 text-pink-700 ring-pink-600/20",
    gradient: "from-pink-400 to-rose-500",
  },
  home: {
    badge: "bg-amber-50 text-amber-700 ring-amber-600/20",
    gradient: "from-amber-400 to-orange-500",
  },
  books: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    gradient: "from-emerald-400 to-teal-500",
  },
  sports: {
    badge: "bg-violet-50 text-violet-700 ring-violet-600/20",
    gradient: "from-violet-400 to-purple-500",
  },
};

export const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];
