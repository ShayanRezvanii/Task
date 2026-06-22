export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
      <p className="text-base font-medium text-slate-900">No products found</p>
      <p className="mt-1 text-sm text-slate-500">Try adjusting your filters or search term.</p>
    </div>
  );
}
