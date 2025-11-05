"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function CongestionLegend() {
  const levels = [
    { color: "bg-green-500", label: "Smooth Traffic", avgSpeed: "60+ km/h", description: "Free-flowing traffic" },
    { color: "bg-yellow-500", label: "Moderate Congestion", avgSpeed: "40-60 km/h", description: "Minor delays" },
    { color: "bg-orange-500", label: "Heavy Congestion", avgSpeed: "20-40 km/h", description: "Significant slowdowns" },
    { color: "bg-red-500", label: "Severe Congestion", avgSpeed: "<20 km/h", description: "Major traffic jam" },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader className="p-3 sm:p-6">
        <CardTitle className="text-base sm:text-lg">Congestion Levels Legend</CardTitle>
        <CardDescription className="text-xs sm:text-sm">Color-coded severity indicators</CardDescription>
      </CardHeader>
      <CardContent className="p-3 sm:p-6 pt-0 sm:pt-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {levels.map((level, index) => (
            <div key={index} className="flex items-start gap-2 sm:gap-3">
              <div className={`w-4 h-4 sm:w-6 sm:h-6 rounded flex-shrink-0 mt-0.5 sm:mt-1 ${level.color}`} />
              <div className="min-w-0">
                <p className="font-semibold text-xs sm:text-sm line-clamp-1">{level.label}</p>
                <p className="text-xs text-muted-foreground">{level.avgSpeed}</p>
                <p className="text-xs text-muted-foreground">{level.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
