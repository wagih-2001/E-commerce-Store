export function ProductsLoading() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-268/280 rounded-xl bg-neutral-200" />
          <div className="mx-auto mt-4 h-3 w-1/3 rounded bg-neutral-200" />
          <div className="mx-auto mt-3 h-4 w-4/5 rounded bg-neutral-200" />
          <div className="mx-auto mt-3 h-4 w-1/3 rounded bg-neutral-200" />
        </div>
      ))}
    </div>
  );
}
