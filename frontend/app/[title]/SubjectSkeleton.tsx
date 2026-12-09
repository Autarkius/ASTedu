export default function SubjectSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="h-3 w-40 bg-line/80" />

      <div className="mt-6 h-[236px] border border-line bg-brand sm:h-[248px]">
        <div className="flex h-full flex-col justify-between px-7 py-10 sm:flex-row sm:items-end sm:px-12 sm:py-12">
          <div>
            <div className="h-2.5 w-20 bg-paper/15" />
            <div className="mt-5 h-9 w-56 bg-paper/15 sm:w-72" />
            <div className="mt-4 h-2.5 w-28 bg-paper/10" />
          </div>
          <div className="border-t border-paper/10 pt-5 sm:border-t-0 sm:pt-0">
            <div className="h-7 w-28 bg-paper/15" />
            <div className="mt-2 h-2 w-20 bg-paper/10" />
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-5 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="h-2.5 w-16 bg-line/80" />
          <div className="mt-3 h-7 w-32 bg-line" />
        </div>
        <div className="h-11 w-full border border-line bg-parchment sm:w-72" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="border border-line bg-parchment">
            <div className="aspect-[3/4] bg-[#ece4d3]" />
            <div className="px-5 pb-5 pt-4">
              <div className="h-4 w-4/5 bg-line" />
              <div className="mt-2 h-4 w-1/2 bg-line/80" />
              <div className="mt-2.5 h-3 w-2/5 bg-line/65" />
              <div className="mt-6 flex gap-2">
                <div className="h-10 flex-1 border border-line" />
                <div className="h-10 flex-1 bg-brand/15" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
