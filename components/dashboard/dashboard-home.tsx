"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapView } from "./map-view"
import { CongestionLegend } from "./congestion-legend"

export function DashboardHome() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-balance">Real-Time Traffic Congestion Map</h2>
        <p className="text-sm sm:text-base text-muted-foreground">Live traffic data from 1,247 sensors</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
        <StatCard icon="🟢" label="Smooth" value="45%" color="text-green-500" />
        <StatCard icon="🟡" label="Moderate" value="28%" color="text-yellow-500" />
        <StatCard icon="🟠" label="Heavy" value="20%" color="text-orange-500" />
        <StatCard icon="🔴" label="Severe" value="7%" color="text-red-500" />
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="p-3 sm:p-6">
          <CardTitle className="text-base sm:text-lg">City Traffic Map</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Color-coded zones show congestion severity</CardDescription>
        </CardHeader>
        <CardContent className="p-3 sm:p-6 pt-0 sm:pt-0">
          <MapView />
        </CardContent>
      </Card>

      <CongestionLegend />
    </div>
  )
}

interface StatCardProps {
  icon: string
  label: string
  value: string
  color: string
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-3 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-2">
          <div className="text-center sm:text-left w-full">
            <p className="text-xs sm:text-sm text-muted-foreground">{label}</p>
            <p className={`text-xl sm:text-2xl font-bold ${color}`}>{value}</p>
          </div>
          <span className="text-2xl sm:text-3xl">{icon}</span>
        </div>
      </CardContent>
    </Card>
  )
}
