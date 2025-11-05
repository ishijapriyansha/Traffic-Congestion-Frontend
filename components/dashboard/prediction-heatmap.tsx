"use client"

import { useState, useEffect } from "react"

interface HeatmapData {
  zone: string
  predictions: number[]
}

export function PredictionHeatmap() {
  const hours = Array.from({ length: 6 }, (_, i) => `+${i}h`)
  const zones = ["Zone A", "Zone B", "Zone C", "Zone D"]
  const [heatmapData, setHeatmapData] = useState<HeatmapData[]>([])

  useEffect(() => {
    const initializeData = () => {
      return zones.map((zone) => ({
        zone,
        predictions: Array.from({ length: 6 }, () => Math.floor(Math.random() * 100)),
      }))
    }

    setHeatmapData(initializeData())

    // Simulate real-time prediction updates
    const interval = setInterval(() => {
      setHeatmapData(
        zones.map((zone) => ({
          zone,
          predictions: Array.from({ length: 6 }, (_, i) => {
            // Make predictions more realistic - congestion typically increases and then decreases
            const baseValue = 30 + i * 10
            return Math.max(10, Math.min(90, baseValue + (Math.random() - 0.5) * 20))
          }),
        })),
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getColor = (value: number) => {
    if (value < 25) return { bg: "bg-green-500/70", text: "text-green-100" }
    if (value < 40) return { bg: "bg-yellow-500/70", text: "text-yellow-100" }
    if (value < 60) return { bg: "bg-orange-500/70", text: "text-orange-100" }
    return { bg: "bg-red-500/70", text: "text-red-100" }
  }

  if (heatmapData.length === 0) return null

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-muted/10">
      <div className="inline-block min-w-full p-4">
        <div className="flex gap-4">
          {/* Zone labels */}
          <div className="flex flex-col gap-2 justify-between pt-8">
            {zones.map((zone) => (
              <div key={zone} className="w-14 h-8 flex items-center text-xs font-semibold text-muted-foreground">
                {zone}
              </div>
            ))}
          </div>

          {/* Heatmap grid */}
          <div className="flex flex-col">
            {/* Time headers */}
            <div className="flex gap-2 pb-2">
              {hours.map((hour) => (
                <div key={hour} className="text-xs text-muted-foreground text-center w-12 font-semibold">
                  {hour}
                </div>
              ))}
            </div>

            {/* Heatmap cells */}
            <div className="flex gap-2">
              {heatmapData[0].predictions.map((_, hourIdx) => (
                <div key={hourIdx} className="flex flex-col gap-2">
                  {heatmapData.map((zoneData, zoneIdx) => {
                    const value = Math.round(zoneData.predictions[hourIdx])
                    const colors = getColor(value)
                    return (
                      <div
                        key={`${zoneIdx}-${hourIdx}`}
                        className={`w-12 h-8 rounded ${colors.bg} transition-all hover:scale-110 cursor-pointer flex items-center justify-center text-xs font-bold ${colors.text} hover:shadow-lg hover:shadow-current`}
                        title={`${zoneData.zone} in ${hours[hourIdx]}: ${value}% congestion`}
                      >
                        {value}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="border-t border-border px-4 py-3 flex gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500/70" />
          <span className="text-muted-foreground">Smooth (0-24%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-yellow-500/70" />
          <span className="text-muted-foreground">Moderate (25-39%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-500/70" />
          <span className="text-muted-foreground">Heavy (40-59%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500/70" />
          <span className="text-muted-foreground">Severe (60-100%)</span>
        </div>
      </div>
    </div>
  )
}
