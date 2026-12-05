export function CardSkeletons({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading properties">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-brand-100 bg-white">
          <div className="aspect-[4/3] bg-brand-50" />
          <div className="space-y-3 p-4">
            <div className="h-5 w-2/3 rounded bg-brand-50" />
            <div className="h-4 w-1/2 rounded bg-brand-50" />
            <div className="h-6 w-1/3 rounded bg-brand-50" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 px-6 py-14 text-center">
      <p className="font-display text-xl font-semibold text-brand-900">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
      <p className="font-display text-lg font-semibold text-red-800">Something went wrong</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-red-700">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-danger mt-5">
          Try again
        </button>
      )}
    </div>
  );
}
