/**
 * Skeleton loader for clinical trials list
 */
export default function ClinicalTrialsListSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-5" aria-hidden="true">
      {[1, 2].map((i) => (
        <div
          key={i}
          className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm motion-safe:animate-pulse md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[25%_minmax(0,1fr)]"
        >
          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="h-7 w-28 rounded bg-slate-100"></div>
              <div className="h-4 w-24 rounded bg-slate-100"></div>
            </div>
            <div className="mt-3 h-7 w-4/5 rounded bg-slate-100"></div>
            <div className="mt-2 h-6 w-3/4 rounded bg-slate-100"></div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 border-t border-gray-100 pt-2">
              <div className="h-8 w-24 rounded bg-slate-100"></div>
              <div className="flex h-11 items-center">
                <div className="h-4 w-36 rounded bg-slate-100"></div>
              </div>
            </div>
          </div>
          <div className="hidden bg-gray-50 md:order-first md:block"></div>
        </div>
      ))}
    </div>
  );
}
