"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  PlusCircle,
  Settings,
  ShoppingBag,
  Store,
  User,
} from "lucide-react"
import { cn } from "@/lib/utils"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { logout } from "@/app/auth/actions"

const navItems = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Restaurants",
    href: "/dashboard/restaurants",
    icon: Store,
  },
  {
    title: "Menu Management",
    href: "/dashboard/menu",
    icon: MenuIcon,
  },
  {
    title: "Orders",
    href: "/dashboard/orders",
    icon: ShoppingBag,
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className="border-r border-zinc-100 bg-white group-data-[collapsible=icon]:w-[80px] transition-all duration-500">
      <SidebarHeader className="h-24 flex items-center px-6 border-b border-zinc-50 bg-white">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/20 relative overflow-hidden group/logo">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/logo:translate-y-0 transition-transform duration-500" />
            <Store className="h-6 w-6 text-white relative z-10" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-black text-xl tracking-tighter text-zinc-900 leading-none">
              Foodzy
            </span>
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.1em] mt-1">Dashboard</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="pt-8 px-4 bg-white">
        <SidebarMenu className="gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  render={<Link href={item.href} />}
                  isActive={isActive}
                  tooltip={item.title}
                  className={cn(
                    "h-12 px-4 rounded-2xl transition-all duration-300 font-bold text-xs group/btn overflow-hidden",
                    isActive 
                      ? "bg-primary/10 text-primary shadow-sm" 
                      : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                  )}
                >
                  <item.icon className={cn("h-5 w-5 mr-3 transition-colors duration-300", isActive ? "text-primary" : "text-zinc-400 group-hover/btn:text-primary")} />
                  <span className={cn("group-data-[collapsible=icon]:hidden relative z-10", isActive ? "font-black" : "font-medium")}>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-6 border-t border-zinc-50 bg-white">
        <SidebarMenu>
          <SidebarMenuItem>
            <form action={logout}>
              <SidebarMenuButton 
                type="submit"
                className="w-full h-12 px-4 rounded-xl text-zinc-500 hover:text-primary hover:bg-primary/5 transition-all font-black text-[10px] uppercase tracking-widest group/logout"
              >
                <LogOut className="h-4 w-4 mr-3 transition-colors group-hover/logout:translate-x-1" />
                <span className="group-data-[collapsible=icon]:hidden">Sign Out</span>
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
