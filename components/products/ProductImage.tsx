import { CATEGORY_STYLES } from "@/lib/constants";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function ProductImage({ category, name, size = "md" }: { category: Category; name: string; size?: "sm" | "md" }) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-lg bg-gradient-to-br text-white",
        CATEGORY_STYLES[category].gradient,
        size === "sm" ? "h-16 w-16 text-xl" : "aspect-[4/3] w-full text-5xl",
      )}
      aria-hidden="true"
    >
      <span className="font-semibold">{initial}</span>
    </div>
  );
}
