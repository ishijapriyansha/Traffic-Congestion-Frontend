"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PredictionHeatmap } from "./prediction-heatmap"
import { Zap, TrendingUp } from "lucide-react"

export function PredictionPanel() {
  const [predictions, setPredictions] = useState({
    congestionIndex: 42,
    avgSpeedForecast: 38,
    trend: "up" as const,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setPredictions((prev) => ({
        congestionIndex: Math.max(10, Math.min(95, prev.congestionIndex + (Math.random() - 0.5) * 15)),
        avgSpeedForecast: Math.max(15, Math.min(65, prev.avgSpeedForecast + (Math.random() - 0.5) * 8)),
        trend: Math.random() > 0.5 ? "up" : "down",
      }))
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const getRiskLevel = (congestion: number) => {
    if (congestion < 30)
      return { label: "Low Risk", color: "from-green-500/80 to-green-600", textColor: "text-green-400" }
    if (congestion < 50)
      return { label: "Medium Risk", color: "from-yellow-500/80 to-yellow-600", textColor: "text-yellow-400" }
    if (congestion < 70)
      return { label: "High Risk", color: "from-orange-500/80 to-orange-600", textColor: "text-orange-400" }
    return { label: "Critical Risk", color: "from-red-500/80 to-red-600", textColor: "text-red-400" }
  }

  const riskLevel = getRiskLevel(predictions.congestionIndex)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-primary" />
              <CardTitle>Traffic Predictions</CardTitle>
            </div>
            <CardDescription>ML-based forecasts for next 6 hours</CardDescription>
          </div>
          <div
            className={`px-3 py-1 rounded-full text-xs font-semibold ${riskLevel.color} border border-current ${riskLevel.textColor}`}
          >
            {riskLevel.label}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Key prediction metrics */}
        <div className="grid grid-cols-2 gap-4">
          <PredictionMetric
            label="Predicted Congestion Index"
            value={`${Math.round(predictions.congestionIndex)}%`}
            trend={predictions.trend}
            subtext="System-wide average"
          />
          <PredictionMetric
            label="Average Speed Forecast"
            value={`${Math.round(predictions.avgSpeedForecast)} km/h`}
            trend={predictions.trend === "up" ? "down" : "up"}
            subtext="Estimated average"
          />
        </div>

        {/* Heatmap section */}
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">Congestion Forecast (6-Hour Window)</h4>
            <p className="text-xs text-muted-foreground mb-3">Predicted congestion levels for each zone</p>
          </div>
          <PredictionHeatmap />
        </div>

        {/* Prediction insights */}
        <div className="bg-muted/30 rounded-lg p-4 border border-border">
          <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Forecast Insights
          </h4>
          <ul className="text-xs text-muted-foreground space-y-2">
            <li>• Peak congestion expected in +2 hours</li>
            <li>• Downtown zone will see {Math.random() > 0.5 ? "heavy delays" : "moderate congestion"}</li>
            <li>• Highway corridor recommended for alternate routing</li>
            <li>• Expected normalization by +5 hours</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

interface PredictionMetricProps {
  label: string
  value: string
  trend: "up" | "down"
  subtext: string
}

function PredictionMetric({ label, value, trend, subtext }: PredictionMetricProps) {
  return (
    <div className="bg-muted/30 rounded-lg p-4 border border-border">
      <p className="text-xs text-muted-foreground mb-2">{label}</p>
      <div className="flex items-center justify-between mb-2">
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <span className={`text-2xl font-bold ${trend === "up" ? "text-red-500" : "text-green-500"}`}>
          {trend === "up" ? "↑" : "↓"}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{subtext}</p>
    </div>
  )
}
