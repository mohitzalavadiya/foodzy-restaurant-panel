export default function MenuLoading() {
  return (
    <div className="space-y-12 animate-pulse p-2">
       <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-zinc-100 mb-12">
        <div className="space-y-4">
           <div className="h-10 w-64 bg-zinc-100 rounded-2xl" />
           <div className="h-4 w-64 bg-zinc-50 rounded-lg" />
        </div>
        <div className="flex gap-4">
           <div className="h-12 w-64 bg-zinc-50 rounded-2xl" />
           <div className="h-12 w-40 bg-zinc-100 rounded-2xl" />
        </div>
      </div>

      <div className="h-20 w-full bg-white border border-zinc-50 shadow-sm rounded-[2rem] flex items-center px-10 gap-4 mb-12">
         {[1, 2, 3, 4, 5].map(i => (
           <div key={i} className="h-9 w-24 bg-zinc-100 rounded-xl" />
         ))}
         <div className="ml-auto h-11 w-80 bg-zinc-50 rounded-2xl" />
      </div>

      <div className="bg-white border border-zinc-50 shadow-sm rounded-[2.5rem] overflow-hidden">
         <div className="h-20 bg-zinc-50/50 border-b border-zinc-50 px-12 flex items-center gap-10">
            <div className="h-4 w-1/4 bg-zinc-100 rounded-md" />
            <div className="h-4 w-16 bg-zinc-100 rounded-md" />
            <div className="h-4 w-16 bg-zinc-100 rounded-md" />
            <div className="h-4 w-32 bg-zinc-100 rounded-full" />
            <div className="ml-auto h-4 w-10 bg-zinc-100 rounded-md" />
         </div>
         {[1, 2, 3, 4, 5, 6].map(i => (
           <div key={i} className="h-24 border-b border-zinc-50 flex items-center px-12 gap-10">
              <div className="space-y-2 w-1/4">
                 <div className="h-6 w-48 bg-zinc-100 rounded-lg" />
                 <div className="h-3 w-32 bg-zinc-50 rounded-md" />
              </div>
              <div className="h-6 w-20 bg-zinc-50 rounded-full" />
              <div className="h-6 w-16 bg-zinc-100 rounded-lg" />
              <div className="h-10 w-32 bg-zinc-50 rounded-2xl" />
              <div className="ml-auto h-11 w-11 bg-zinc-50 rounded-2xl" />
           </div>
         ))}
      </div>
    </div>
  )
}
