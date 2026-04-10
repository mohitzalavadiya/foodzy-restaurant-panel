import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, MessageSquareQuote } from "lucide-react"
import { cn } from "@/lib/utils"

interface Review {
  id: string
  rating: number
  comment: string
  created_at: string
  profiles: {
    full_name: string | null
  } | null
}

export function RecentReviews({ reviews }: { reviews: Review[] }) {
  return (
    <Card className="border-none shadow-sm bg-white rounded-[2.5rem] h-full overflow-hidden group hover:shadow-2xl transition-all duration-700">
      <CardHeader className="p-10 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black tracking-tight text-zinc-900">Guest Insights</CardTitle>
            <CardDescription className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.2em] opacity-50">Real-time Feedback</CardDescription>
          </div>
           <div className="h-12 w-12 rounded-2xl bg-secondary text-primary flex items-center justify-center shadow-inner">
             <MessageSquareQuote className="h-6 w-6" />
           </div>
        </div>
      </CardHeader>
      <CardContent className="p-10 pt-4 space-y-10">
        {reviews.length === 0 ? (
           <div className="h-[300px] flex flex-col items-center justify-center text-zinc-400 italic text-sm">
              No recent feedback received.
           </div>
        ) : (
          reviews.map((review, i) => (
            <div key={review.id} className="relative pl-14 group/review">
              <div className="absolute left-0 top-0">
                 <Avatar className="h-11 w-11 border-4 border-white shadow-xl group-hover/review:scale-110 transition-transform duration-500">
                   <AvatarFallback className="bg-secondary text-[10px] font-black uppercase text-primary">
                     {(review.profiles?.full_name || "Guest").slice(0, 2)}
                   </AvatarFallback>
                 </Avatar>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-black text-zinc-900 group-hover/review:text-primary transition-colors duration-500">{review.profiles?.full_name || "Premium Guest"}</p>
                  <p className="text-[9px] font-black text-zinc-300 uppercase tracking-widest">
                    {new Date(review.created_at).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        "h-3.5 w-3.5 transition-all duration-500",
                        star <= review.rating ? "fill-primary text-primary group-hover/review:scale-110" : "text-zinc-100"
                      )}
                    />
                  ))}
                </div>
                <p className="text-xs text-zinc-500 font-bold italic leading-relaxed line-clamp-2 transition-colors group-hover/review:text-zinc-800">
                  "{review.comment}"
                </p>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
