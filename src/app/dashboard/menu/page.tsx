'use client'

import { useEffect, useState, useMemo } from 'react'
import { Plus, Search, MoreHorizontal, Pencil, Trash2, Utensils, IndianRupee, Filter, ChevronRight, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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
import { Badge } from '@/components/ui/badge'
import { Api } from '@/lib/api/client'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export default function MenuPage() {
  const [restaurants, setRestaurants] = useState<any[]>([])
  const [selectedRestaurant, setSelectedRestaurant] = useState<string>('')
  const [menuItems, setMenuItems] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  useEffect(() => {
    fetchRestaurants()
  }, [])

  useEffect(() => {
    if (selectedRestaurant) {
      fetchMenu()
    }
  }, [selectedRestaurant])

  async function fetchRestaurants() {
    try {
      const { data } = await Api.getRestaurants()
      const activeRes = data?.filter(r => r.status === 'active' || r.status === 'approved') || []
      setRestaurants(activeRes)
      if (activeRes.length > 0 && !selectedRestaurant) {
        setSelectedRestaurant(activeRes[0].id)
      }
    } catch (err) {
      toast.error("Establishment sync failed")
    }
  }

  async function fetchMenu() {
    try {
      setLoading(true)
      const { data, error } = await Api.getMenuItems(selectedRestaurant)
      if (error) {
        toast.error("Catalog retrieval failed")
      } else {
        setMenuItems(data || [])
      }
    } finally {
      setLoading(false)
    }
  }

  const categories = useMemo(() => {
    const cats = Array.from(new Set(menuItems.map(item => item.category)))
    return ['all', ...cats]
  }, [menuItems])

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [menuItems, searchQuery, activeCategory])

  async function handleAddItem(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newItem = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      category: formData.get('category') as string,
      restaurant_id: selectedRestaurant,
      is_available: true,
    }

    const { error } = await Api.createMenuItem(newItem)
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Product published to catalog")
      setIsAddOpen(false)
      fetchMenu()
    }
  }

  async function toggleAvailability(id: string, current: boolean) {
    const previousItems = [...menuItems]
    setMenuItems(prev => prev.map(item => 
      item.id === id ? { ...item, is_available: !current } : item
    ))

    const { error } = await Api.updateMenuItem(id, { is_available: !current })
    if (error) {
      toast.error("Inventory update failed")
      setMenuItems(previousItems)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b">
        <div className="space-y-1">
           <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Menu <span className="text-primary italic">Management</span>
          </h1>
          <p className="text-sm text-muted-foreground font-medium">Engineering culinary offerings | Premium Master Catalog</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3">
           <Select value={selectedRestaurant} onValueChange={(value) => value && setSelectedRestaurant(value)}>
            <SelectTrigger className="w-[240px] h-10 rounded-lg bg-muted/50 border-muted">
              <SelectValue placeholder="Establishment Context" />
            </SelectTrigger>
            <SelectContent className="rounded-lg border shadow-lg">
              {restaurants.map((res) => (
                <SelectItem key={res.id} value={res.id} className="cursor-pointer">
                  {res.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button disabled={!selectedRestaurant} className="h-10 px-6 font-bold">
                <Plus className="mr-2 h-4 w-4" /> Create Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] rounded-xl border shadow-lg p-0 overflow-hidden">
              <form onSubmit={handleAddItem}>
                <div className="bg-primary p-8 text-primary-foreground relative">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold tracking-tight">Add Menu Item</DialogTitle>
                    <DialogDescription className="text-primary-foreground/80 font-medium text-sm mt-1">
                      Initialize a new culinary asset in your catalog.
                    </DialogDescription>
                  </DialogHeader>
                </div>
                <div className="p-8 space-y-6 bg-background">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Product Title</Label>
                    <Input id="name" name="name" placeholder="e.g. Signature Truffle Pizza" required className="h-11 bg-muted/30 focus-visible:ring-primary/20" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Price (₹)</Label>
                      <Input id="price" name="price" type="number" step="1" placeholder="499" required className="h-11 bg-muted/30 focus-visible:ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Category</Label>
                      <Input id="category" name="category" placeholder="Appetizer" required className="h-11 bg-muted/30 focus-visible:ring-primary/20" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Description</Label>
                    <Input id="description" name="description" placeholder="Notes, ingredients, or allergens..." className="h-11 bg-muted/30 focus-visible:ring-primary/20" />
                  </div>
                </div>
                <div className="p-8 bg-muted/20 border-t flex justify-end gap-3">
                  <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} className="h-11 px-8 font-bold">Cancel</Button>
                  <Button type="submit" className="h-11 px-8 font-bold">Publish to Catalog</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-card p-4 rounded-xl border shadow-sm">
        <div className="flex items-center gap-1 bg-muted p-1 rounded-lg w-full lg:w-auto overflow-x-auto no-scrollbar">
           {categories.map((cat) => (
             <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-md text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all",
                  activeCategory === cat 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-background"
                )}
             >
               {cat}
             </button>
           ))}
        </div>
        <div className="relative w-full lg:max-w-md">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
           <Input 
              placeholder="Search Menu..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 pl-10 bg-muted/50 border-muted focus-visible:ring-primary/20" 
            />
        </div>
      </div>

      <Card className="border shadow-sm overflow-hidden rounded-xl">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="h-14 hover:bg-transparent">
                <TableHead className="pl-6 w-[400px]">Product Specification</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <TableRow key={i} className="animate-pulse border-zinc-50 h-24">
                    <TableCell className="pl-12"><div className="h-6 w-56 bg-zinc-50 rounded-lg" /></TableCell>
                    <TableCell><div className="h-5 w-20 bg-zinc-50 rounded-full" /></TableCell>
                    <TableCell><div className="h-6 w-16 bg-zinc-50 rounded-lg" /></TableCell>
                    <TableCell><div className="h-10 w-32 bg-zinc-50 rounded-2xl mx-auto" /></TableCell>
                    <TableCell className="pr-12"><div className="h-11 w-11 bg-zinc-50 rounded-2xl ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : filteredItems.length === 0 ? (
                <TableRow className="hover:bg-transparent h-[400px]">
                  <TableCell colSpan={5} className="text-center">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="h-20 w-20 rounded-[2rem] bg-zinc-50 flex items-center justify-center opacity-50">
                           <XCircle className="h-10 w-10 text-zinc-300" />
                        </div>
                        <div className="space-y-1">
                           <p className="font-black uppercase text-[10px] tracking-[0.2em] text-zinc-400">Zero Catalog Nodes</p>
                           <p className="text-[10px] font-bold text-zinc-300 italic">No assets matching the current configuration.</p>
                        </div>
                      </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredItems.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/30 transition-all duration-300 h-20 group">
                    <TableCell className="pl-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-foreground text-sm leading-none group-hover:text-primary transition-colors">
                          {item.name}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground mt-1 truncate max-w-[300px]">
                          {item.description || "Baseline specification pending review"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                       <Badge variant="secondary" className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md">
                         {item.category}
                       </Badge>
                    </TableCell>
                    <TableCell className="font-bold text-base text-foreground">
                      ₹{item.price.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <button 
                        onClick={() => toggleAvailability(item.id, item.is_available)}
                        className={cn(
                          "px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all duration-300 border shadow-sm w-32",
                          item.is_available 
                          ? "bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-600 hover:text-white" 
                          : "bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-600 hover:text-white"
                        )}
                      >
                         {item.is_available ? "Operational" : "Offline"}
                      </button>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 w-9"
                        >
                          <MoreHorizontal className="h-4 w-4" />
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
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="flex items-center justify-center pt-8">
         <div className="h-1.5 w-1.5 rounded-full bg-zinc-200 mx-1" />
         <div className="h-1.5 w-10 rounded-full bg-zinc-100 mx-1" />
         <div className="h-1.5 w-1.5 rounded-full bg-zinc-200 mx-1" />
      </div>
    </div>
  )
}
