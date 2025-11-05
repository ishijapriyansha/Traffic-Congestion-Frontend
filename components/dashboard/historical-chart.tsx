"use client"

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from "recharts"
import { useState } from "react"

interface HistoricalChartProps {
  timeWindow: string
  region: string
}

export function HistoricalChart({ timeWindow, region }: HistoricalChartProps) {
  const [chartType, setChartType] = useState<"line" | "bar" | "composed">("composed")

  const generateData = () => {
    const dataPoints: Record<
      string,
      Array<{
        time: string
        avgCongestion: number
        avgSpeed: number
        incidents: number
        congestionVolume: number
      }>
    > = {
      "24h": [
        { time: "00:00", avgCongestion: 15, avgSpeed: 65, incidents: 2, congestionVolume: 450 },
        { time: "04:00", avgCongestion: 8, avgSpeed: 75, incidents: 0, congestionVolume: 240 },
        { time: "08:00", avgCongestion: 45, avgSpeed: 30, incidents: 5, congestionVolume: 1350 },
        { time: "12:00", avgCongestion: 28, avgSpeed: 50, incidents: 2, congestionVolume: 840 },
        { time: "16:00", avgCongestion: 52, avgSpeed: 25, incidents: 8, congestionVolume: 1560 },
        { time: "20:00", avgCongestion: 35, avgSpeed: 40, incidents: 3, congestionVolume: 1050 },
        { time: "24:00", avgCongestion: 12, avgSpeed: 70, incidents: 1, congestionVolume: 360 },
      ],
      "7d": [
        { time: "Mon", avgCongestion: 32, avgSpeed: 45, incidents: 18, congestionVolume: 960 },
        { time: "Tue", avgCongestion: 28, avgSpeed: 50, incidents: 14, congestionVolume: 840 },
        { time: "Wed", avgCongestion: 35, avgSpeed: 42, incidents: 22, congestionVolume: 1050 },
        { time: "Thu", avgCongestion: 30, avgSpeed: 48, incidents: 16, congestionVolume: 900 },
        { time: "Fri", avgCongestion: 45, avgSpeed: 32, incidents: 28, congestionVolume: 1350 },
        { time: "Sat", avgCongestion: 22, avgSpeed: 55, incidents: 8, congestionVolume: 660 },
        { time: "Sun", avgCongestion: 18, avgSpeed: 62, incidents: 5, congestionVolume: 540 },
      ],
      "30d": [
        { time: "W1", avgCongestion: 28, avgSpeed: 50, incidents: 72, congestionVolume: 840 },
        { time: "W2", avgCongestion: 32, avgSpeed: 45, incidents: 88, congestionVolume: 960 },
        { time: "W3", avgCongestion: 26, avgSpeed: 52, incidents: 64, congestionVolume: 780 },
        { time: "W4", avgCongestion: 35, avgSpeed: 42, incidents: 102, congestionVolume: 1050 },
      ],
    }

    return dataPoints[timeWindow] || dataPoints["24h"]
  }

  const data = generateData()

  const CustomTooltip = (props: any) => {
    const { active, payload, label } = props
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 border border-slate-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold text-sm">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-xs mt-1">
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 5, right: 30, left: 0, bottom: 5 },
    }

    switch (chartType) {
      case "line":
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <YAxis yAxisId="left" stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="avgCongestion"
              stroke="hsl(29.23, 90%, 50%)"
              dot={false}
              strokeWidth={2}
              name="Avg Congestion %"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="avgSpeed"
              stroke="hsl(94.1, 90%, 52%)"
              dot={false}
              strokeWidth={2}
              name="Avg Speed (km/h)"
            />
          </LineChart>
        )
      case "bar":
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <YAxis stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar dataKey="incidents" fill="hsl(0, 100%, 50%)" name="Traffic Incidents" />
            <Bar dataKey="congestionVolume" fill="hsl(29.23, 90%, 50%)" name="Congestion Volume" />
          </BarChart>
        )
      case "composed":
        return (
          <ComposedChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <YAxis yAxisId="left" stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="avgCongestion"
              stroke="hsl(29.23, 90%, 50%)"
              dot={false}
              strokeWidth={2}
              name="Avg Congestion %"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="avgSpeed"
              stroke="hsl(94.1, 90%, 52%)"
              dot={false}
              strokeWidth={2}
              name="Avg Speed (km/h)"
            />
            <Bar yAxisId="left" dataKey="incidents" fill="hsl(0, 100%, 50%)" opacity={0.3} name="Incidents" />
          </ComposedChart>
        )
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(["line", "bar", "composed"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setChartType(type)}
            className={`px-3 py-1 rounded text-sm font-medium transition-all ${
              chartType === type
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Chart container */}
      <ResponsiveContainer width="100%" height={300}>
        {renderChart()}
      </ResponsiveContainer>

      {/* Statistics summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-border">
        <StatItem
          label="Avg Congestion"
          value={`${Math.round(data.reduce((sum, d) => sum + d.avgCongestion, 0) / data.length)}%`}
        />
        <StatItem
          label="Avg Speed"
          value={`${Math.round(data.reduce((sum, d) => sum + d.avgSpeed, 0) / data.length)} km/h`}
        />
        <StatItem label="Total Incidents" value={data.reduce((sum, d) => sum + d.incidents, 0)} />
        <StatItem label="Peak Congestion" value={`${Math.max(...data.map((d) => d.avgCongestion))}%`} />
      </div>
    </div>
  )
}

function StatItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-muted/30 rounded-lg p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-bold mt-1">{value}</p>
    </div>
  )
}
