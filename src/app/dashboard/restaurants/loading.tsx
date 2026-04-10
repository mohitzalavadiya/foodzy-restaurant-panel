export default function RestaurantsLoading() {
  return (
    <div className="space-y-12 animate-pulse p-2">
       <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-zinc-100 mb-12">
        <div className="space-y-4">
           <div className="h-10 w-64 bg-zinc-100 rounded-2xl" />
           <div className="h-4 w-64 bg-zinc-50 rounded-lg" />
        </div>
        <div className="h-12 w-48 bg-zinc-100 rounded-2xl shadow-sm" />
      </div>

      <div className="grid gap-10 lg:grid-cols-2 xl:grid-cols-3 mt-12">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-[550px] bg-white border border-zinc-50 shadow-sm rounded-[3rem] overflow-hidden space-y-8 p-0">
             <div className="h-64 bg-zinc-50 flex items-center justify-center">
                <div className="h-24 w-24 bg-zinc-100 rounded-3xl" />
             </div>
             <div className="px-10 space-y-6">
                <div className="space-y-3">
                   <div className="h-8 w-3/4 bg-zinc-100 rounded-xl" />
                   <div className="h-4 w-1/2 bg-zinc-50 rounded-md" />
                </div>
                <div className="h-12 w-full bg-zinc-50 rounded-2xl" />
                <div className="pt-8 border-t border-zinc-50 grid grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <div className="h-3 w-20 bg-zinc-50 rounded-md" />
                      <div className="h-6 w-12 bg-zinc-100 rounded-lg" />
                   </div>
                   <div className="space-y-2">
                      <div className="h-3 w-20 bg-zinc-50 rounded-md" />
                      <div className="h-6 w-12 bg-zinc-100 rounded-lg" />
                   </div>
                </div>
                <div className="h-14 w-full bg-zinc-50 rounded-2xl" />
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}
