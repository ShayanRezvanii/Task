import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(1000),
  price: z.coerce.number().positive("Price must be greater than 0"),
  category: z.enum(["electronics", "clothing", "home", "books", "sports"]),
  stock: z.coerce.number().int().nonnegative("Stock cannot be negative"),
});

export type CreateProductSchema = z.infer<typeof createProductSchema>;
