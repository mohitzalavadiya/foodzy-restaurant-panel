export default function OrdersLoading() {
  return (
    <div className="space-y-12 animate-pulse p-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-zinc-50 mb-12">
        <div className="space-y-4">
           <div className="h-10 w-64 bg-zinc-100 rounded-2xl" />
           <div className="h-4 w-64 bg-zinc-50 rounded-lg" />
        </div>
        <div className="h-12 w-40 bg-zinc-50 rounded-2xl border border-zinc-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          {[1, 2, 3].map((i) => (
             <div key={i} className="h-64 bg-white border border-zinc-50 shadow-sm rounded-[3rem] p-10 space-y-6">
                <div className="flex justify-between items-start">
                   <div className="flex gap-4">
                      <div className="h-14 w-14 bg-zinc-100 rounded-2xl" />
                      <div className="space-y-3">
                         <div className="h-6 w-48 bg-zinc-100 rounded-lg" />
                         <div className="h-3 w-32 bg-zinc-50 rounded-md" />
                      </div>
                   </div>
                   <div className="h-8 w-24 bg-zinc-50 rounded-full" />
                </div>
                <div className="h-24 w-full bg-zinc-50/50 rounded-3xl" />
             </div>
          ))}
        </div>
        <div className="lg:col-span-4 space-y-8">
           <div className="h-80 bg-zinc-900/5 rounded-[2.5rem] border border-zinc-100" />
           <div className="h-64 bg-white border border-zinc-50 rounded-[2.5rem] p-10 space-y-4">
              <div className="h-4 w-32 bg-zinc-100 rounded-md" />
              {[1, 2, 3].map(i => (
                <div key={i} className="h-12 w-full bg-zinc-50 rounded-xl" />
              ))}
           </div>
        </div>
      </div>
    </div>
  )
}
