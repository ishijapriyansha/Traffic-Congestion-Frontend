"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HistoricalChart } from "./historical-chart"
import { TrendingUp, Calendar } from "lucide-react"

export function AnalyticsPanel() {
  const [timeWindow, setTimeWindow] = useState("24h")
  const [region, setRegion] = useState("downtown")

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <CardTitle>Historical Traffic Trends</CardTitle>
            </div>
            <CardDescription>Analyze congestion patterns and performance metrics</CardDescription>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Select value={timeWindow} onValueChange={setTimeWindow}>
              <SelectTrigger className="w-full md:w-40 bg-muted border-border">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="w-full md:w-40 bg-muted border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="downtown">Downtown</SelectItem>
                <SelectItem value="suburb">Suburbs</SelectItem>
                <SelectItem value="highway">Highway</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <HistoricalChart timeWindow={timeWindow} region={region} />
      </CardContent>
    </Card>
  )
}
