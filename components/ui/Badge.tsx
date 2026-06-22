import type { Category } from "@/lib/types";
import { CATEGORY_STYLES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Badge({ category, label }: { category: Category; label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        CATEGORY_STYLES[category].badge,
      )}
    >
      {label}
    </span>
  );
}
