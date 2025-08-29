"use client"

import type * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Activity, BarChart, FileText, FolderOpen, Home, Lock, Settings, UploadCloud } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const navItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: Home,
  },
  {
    title: "Upload Data",
    href: "/upload",
    icon: UploadCloud,
  },
  {
    title: "Risk Analysis",
    href: "/risk-analysis",
    icon: BarChart,
  },
  {
    title: "Health Insights",
    href: "/health-insights",
    icon: Activity,
  },
  {
    title: "Medical Records",
    href: "/medical-records",
    icon: FileText,
  },
  {
    title: "Data Visualization",
    href: "/data-visualization",
    icon: FolderOpen,
  },
  {
    title: "Privacy Center",
    href: "/privacy-center",
    icon: Lock,
  },
  {
    title: "Profile & Settings",
    href: "/profile-settings",
    icon: Settings,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar {...props}>
      <SidebarHeader className="p-4">
        <h2 className="text-xl font-bold text-primary">CuraGenie</h2>
        <p className="text-sm text-muted-foreground">Genomic Health Platform</p>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
