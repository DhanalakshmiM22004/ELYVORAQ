// Grey shimmering placeholders shown while data loads
export const CardSkeletons = ({ n = 3, className = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3' }) => (
  <div data-skeleton role="status" aria-label="Loading" className={className}>{Array.from({ length: n }, (_, i) => (
    <div key={i} className="rounded-2xl border border-gold/20 p-4"><div className="sk h-40" /><div className="sk mt-4 h-5 w-3/4" /><div className="sk mt-2 h-4 w-1/2" /><div className="sk mt-4 h-9 w-28" /></div>))}</div>
);
export const RowSkeletons = ({ n = 3, className = '' }) => (
  <div data-skeleton role="status" aria-label="Loading" className={`w-full space-y-4 ${className}`}>{Array.from({ length: n }, (_, i) => (
    <div key={i} className="flex items-center gap-4 rounded-2xl border border-gold/20 p-4"><div className="sk h-16 w-20 shrink-0" /><div className="flex-1"><div className="sk h-4 w-2/3" /><div className="sk mt-2 h-3 w-1/3" /></div></div>))}</div>
);
export const PageSkeleton = () => (
  <div data-skeleton role="status" aria-label="Loading" className="mx-auto max-w-[1200px] px-6 pb-20 pt-32"><div className="sk h-64" /><div className="sk mt-6 h-8 w-2/3" /><div className="sk mt-3 h-4 w-1/2" /><RowSkeletons className="mt-8" /></div>
);
