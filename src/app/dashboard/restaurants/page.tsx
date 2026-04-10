'use client'

import { useEffect, useState } from 'react'
import { Plus, Store, MoreHorizontal, Pencil, Trash2, Globe, MapPin, ChevronRight, UtensilsCrossed, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Api } from '@/lib/api/client'
import { toast } from 'sonner'
import Link from 'next/link'

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isAddOpen, setIsAddOpen] = useState(false)

  useEffect(() => {
    fetchRestaurants()
  }, [])

  async function fetchRestaurants() {
    try {
      setLoading(true)
      const { data, error } = await Api.getRestaurants()
      if (error) {
        toast.error("Establishment sync failed")
      } else {
        setRestaurants(data || [])
      }
    } finally {
      setLoading(false)
    }
  }

  async function handleAddRestaurant(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newRestaurant = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      address: formData.get('address') as string,
      status: 'pending' as const,
    }

    const { error } = await Api.createRestaurant(newRestaurant)
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Establishment registration submitted for verification.")
      setIsAddOpen(false)
      fetchRestaurants()
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b">
        <div className="space-y-1">
           <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Establishment <span className="text-primary italic">Network</span>
          </h1>
          <p className="text-sm text-muted-foreground font-medium">Fleet Management | Location & Brand Control</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="h-10 px-6 font-bold shadow-sm">
              <Plus className="mr-2 h-4 w-4" /> Register Establishment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] rounded-xl border shadow-lg p-0 overflow-hidden">
            <form onSubmit={handleAddRestaurant}>
               <div className="bg-primary p-8 text-primary-foreground relative">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold tracking-tight">Register Establishment</DialogTitle>
                    <DialogDescription className="text-primary-foreground/80 font-medium text-sm mt-1">
                      Submit new location for system-wide verification.
                    </DialogDescription>
                  </DialogHeader>
                </div>
              <div className="p-8 space-y-6 bg-background">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Brand Identity</Label>
                  <Input id="name" name="name" placeholder="e.g. The Silver Spoon Executive" required className="h-11 bg-muted/30 focus-visible:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Address</Label>
                  <Input id="address" name="address" placeholder="Sector 9, Gastro District, IN" required className="h-11 bg-muted/30 focus-visible:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Mission Statement</Label>
                  <Textarea id="description" name="description" placeholder="A brief tactical overview of your culinary concept..." className="resize-none h-32 bg-muted/30 focus-visible:ring-primary/20" />
                </div>
              </div>
              <div className="p-8 bg-muted/20 border-t flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} className="h-11 px-8 font-bold">Cancel</Button>
                <Button type="submit" className="h-11 px-8 font-bold">Submit Request</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          [1, 2, 3].map((_, i) => (
             <div key={i} className="h-96 bg-muted animate-pulse rounded-xl border" />
          ))
        ) : restaurants.length === 0 ? (
          <div className="col-span-full h-80 flex flex-col items-center justify-center bg-muted/30 border-2 border-dashed rounded-xl text-muted-foreground">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Store className="h-8 w-8 opacity-40" />
            </div>
            <div className="text-center space-y-1">
               <p className="font-bold uppercase text-xs tracking-wider">No Restaurants Found</p>
               <p className="text-xs text-muted-foreground">Initiate registration to activate your first node.</p>
            </div>
          </div>
        ) : (
          restaurants.map((restaurant) => (
            <Card key={restaurant.id} className="group border shadow-sm hover:shadow-md transition-all duration-500 overflow-hidden bg-card rounded-xl">
              <div className="relative h-48 bg-muted flex items-center justify-center overflow-hidden">
                 <Store className="h-16 w-16 text-muted-foreground/20 group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-4 right-4">
                    <Badge variant={restaurant.status === 'active' ? 'default' : 'secondary'} className={cn(
                      "font-bold uppercase text-[9px] tracking-wider px-3 py-1",
                      restaurant.status === 'pending' && "animate-pulse"
                    )}>
                      {restaurant.status}
                    </Badge>
                 </div>
                 <div className="absolute bottom-4 left-6 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                    ID: {restaurant.id.slice(0, 8).toUpperCase()}
                 </div>
              </div>
              
              <CardHeader className="space-y-4 p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                     <CardTitle className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">{restaurant.name}</CardTitle>
                     <CardDescription className="flex items-center gap-1.5 text-xs font-medium">
                       <MapPin className="h-3.5 w-3.5 text-primary/60" />
                       {restaurant.address}
                     </CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9 text-muted-foreground">
                      <MoreHorizontal className="h-5 w-5" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="min-w-[160px]">
                      <DropdownMenuLabel className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground p-3">Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="cursor-pointer font-bold uppercase text-[10px] tracking-wider py-3">
                        <Pencil className="mr-3 h-4 w-4 text-primary" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="cursor-pointer font-bold uppercase text-[10px] tracking-wider py-3 text-destructive">
                        <Trash2 className="mr-3 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              
              <CardContent className="px-6 pb-6">
                <p className="text-xs text-muted-foreground line-clamp-2 font-medium border-l-2 border-primary/20 pl-4 py-1">
                  {restaurant.description || "Mission statement pending administrative review."}
                </p>
                
                <div className="mt-6 pt-6 border-t grid grid-cols-2 gap-4">
                    <div className="space-y-0.5">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Volume</p>
                        <p className="text-xl font-bold text-foreground">0</p>
                    </div>
                    <div className="space-y-0.5">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Catalog</p>
                        <p className="text-xl font-bold text-foreground">0</p>
                    </div>
                </div>

                <div className="mt-6">
                  <Link href="/dashboard/menu" className="block">
                    <Button variant="outline" className="w-full h-11 text-[10px] font-bold uppercase tracking-wider transition-all group/btn shadow-sm">
                      Access Catalog <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
