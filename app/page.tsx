"use client"
import { MainLayout } from "@/components/layout/main-layout"
import { DashboardHome } from "@/components/dashboard/dashboard-home"
import { AnalyticsPanel } from "@/components/dashboard/analytics-panel"
import { PredictionPanel } from "@/components/dashboard/prediction-panel"
import { ApiStatusSection } from "@/components/dashboard/api-status-section"
import { useTrafficData } from "@/lib/hooks/use-traffic-data"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  const { data, loading, error } = useTrafficData(3000)

  if (error && !data) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-screen">
          <Card className="bg-red-500/10 border-red-500/20 max-w-md">
            <CardContent className="pt-6">
              <h2 className="text-lg font-bold text-red-400 mb-2">Connection Error</h2>
              <p className="text-sm text-muted-foreground">{error.message}</p>
              <p className="text-xs text-muted-foreground mt-2">
                Ensure the backend API is running at {process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"}
              </p>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Live data status indicator */}
        <div className="flex items-center gap-2 text-xs">
          <div className={`w-2 h-2 rounded-full ${!loading ? "bg-green-500 animate-pulse" : "bg-yellow-500"}`} />
          <span className="text-muted-foreground">
            {!loading ? "Live data • Last update: now" : "Fetching data..."}
          </span>
        </div>

        <DashboardHome />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnalyticsPanel />
          <PredictionPanel />
        </div>
        <ApiStatusSection />
      </div>
    </MainLayout>
  )
}
