export const SkeletonCard = () => (
  <div className="bg-white rounded-lg overflow-hidden border border-border/50 animate-pulse">
    <div className="aspect-[4/3] bg-stone-200" />
    <div className="p-6 space-y-3">
      <div className="h-5 bg-stone-200 rounded w-3/4" />
      <div className="h-3 bg-stone-200 rounded w-1/2" />
      <div className="h-3 bg-stone-200 rounded w-full mt-4" />
      <div className="h-3 bg-stone-200 rounded w-2/3" />
    </div>
  </div>
);
