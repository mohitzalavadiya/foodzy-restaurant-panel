export default function DashboardLoading() {
  return (
    <div className="space-y-12 animate-pulse p-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-zinc-50 mb-12">
        <div className="space-y-4">
           <div className="h-10 w-64 bg-zinc-100 rounded-2xl" />
           <div className="h-4 w-48 bg-zinc-50 rounded-lg" />
        </div>
        <div className="h-12 w-48 bg-zinc-100 rounded-2xl" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-48 bg-white border border-zinc-50 shadow-sm rounded-[2rem] p-8 space-y-4">
            <div className="flex justify-between items-start">
               <div className="h-10 w-10 bg-zinc-100 rounded-xl" />
               <div className="h-6 w-20 bg-zinc-50 rounded-full" />
            </div>
            <div className="h-10 w-32 bg-zinc-100 rounded-xl" />
            <div className="h-4 w-24 bg-zinc-50 rounded-md" />
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 mt-12">
        <div className="lg:col-span-8 h-[550px] bg-white border border-zinc-50 shadow-sm rounded-[2.5rem] p-10 space-y-6">
           <div className="flex justify-between">
              <div className="space-y-3">
                 <div className="h-8 w-48 bg-zinc-100 rounded-xl" />
                 <div className="h-4 w-64 bg-zinc-50 rounded-md" />
              </div>
              <div className="h-11 w-11 bg-zinc-100 rounded-2xl" />
           </div>
           <div className="flex-1 w-full bg-zinc-50/50 rounded-3xl" />
        </div>
        <div className="lg:col-span-4 h-[550px] bg-white border border-zinc-50 shadow-sm rounded-[2.5rem] p-10 space-y-8">
           <div className="space-y-3">
              <div className="h-8 w-32 bg-zinc-100 rounded-xl" />
              <div className="h-4 w-40 bg-zinc-50 rounded-md" />
           </div>
           <div className="space-y-6">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center gap-4">
                   <div className="h-11 w-11 bg-zinc-100 rounded-2xl shrink-0" />
                   <div className="space-y-2 flex-1">
                      <div className="h-4 w-3/4 bg-zinc-100 rounded-md" />
                      <div className="h-3 w-1/2 bg-zinc-50 rounded-md" />
                   </div>
                   <div className="h-6 w-12 bg-zinc-50 rounded-lg" />
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  )
}
