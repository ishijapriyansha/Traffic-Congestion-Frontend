"use client"

import type React from "react"

import { MapPin, BarChart3, TrendingUp, Radio, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  open: boolean
  onClose?: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 transition-all duration-300 bg-sidebar text-sidebar-foreground border-r border-sidebar-border ${
          open ? "w-64" : "w-0 lg:w-20"
        }`}
      >
        <div className="p-4 sm:p-6 flex items-center justify-between lg:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              T
            </div>
            {open && <span className="font-bold text-lg hidden sm:inline">Traffic</span>}
          </div>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <nav className="space-y-2 px-3 mt-8">
          <NavItem icon={<MapPin className="w-5 h-5" />} label="Map View" open={open} />
          <NavItem icon={<BarChart3 className="w-5 h-5" />} label="Analytics" open={open} />
          <NavItem icon={<TrendingUp className="w-5 h-5" />} label="Predictions" open={open} />
          <NavItem icon={<Radio className="w-5 h-5" />} label="Live Status" open={open} />
        </nav>
      </aside>
    </>
  )
}

interface NavItemProps {
  icon: React.ReactNode
  label: string
  open: boolean
}

function NavItem({ icon, label, open }: NavItemProps) {
  return (
    <Button
      variant="ghost"
      className="w-full justify-start lg:justify-center text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground truncate"
      title={label}
    >
      {icon}
      {open && <span className="ml-3 hidden sm:inline">{label}</span>}
    </Button>
  )
}
