"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, AlertTriangle, Zap, Database, Radio, TrendingUp } from "lucide-react"

interface StatusMetric {
  id: string
  label: string
  value: string | number
  status: "online" | "warning" | "offline"
  icon: React.ReactNode
  subtext: string
  trend?: "up" | "down" | "stable"
}

export function ApiStatusSection() {
  const [metrics, setMetrics] = useState<StatusMetric[]>([])
  const [lastUpdate, setLastUpdate] = useState<string>("")

  useEffect(() => {
    const updateMetrics = () => {
      const newMetrics: StatusMetric[] = [
        {
          id: "kafka",
          label: "Kafka Stream Status",
          value: "Active",
          status: Math.random() > 0.05 ? "online" : "warning",
          icon: <Radio className="w-4 h-4" />,
          subtext: "1,247 sensors streaming",
          trend: "stable",
        },
        {
          id: "last-update",
          label: "Last Updated",
          value: "Now",
          status: "online",
          icon: <Zap className="w-4 h-4" />,
          subtext: "Real-time sync active",
          trend: "stable",
        },
        {
          id: "sensors",
          label: "Total Sensors Connected",
          value: 1247,
          status: Math.random() > 0.02 ? "online" : "warning",
          icon: <Activity className="w-4 h-4" />,
          subtext: Math.random() > 0.02 ? "All zones covered" : "1 zone disconnected",
          trend: Math.random() > 0.5 ? "up" : "stable",
        },
        {
          id: "response-time",
          label: "API Response Time",
          value: `${Math.floor(Math.random() * 50 + 120)}ms`,
          status: "online",
          icon: <TrendingUp className="w-4 h-4" />,
          subtext: "Within SLA (< 500ms)",
          trend: Math.random() > 0.5 ? "down" : "stable",
        },
        {
          id: "database",
          label: "Database Latency",
          value: `${Math.floor(Math.random() * 20 + 50)}ms`,
          status: Math.random() > 0.08 ? "online" : "warning",
          icon: <Database className="w-4 h-4" />,
          subtext: "Query optimization active",
          trend: "stable",
        },
        {
          id: "data-sync",
          label: "Data Sync Lag",
          value: `${Math.floor(Math.random() * 500 + 100)}ms`,
          status: "online",
          icon: <Radio className="w-4 h-4" />,
          subtext: "From Kafka to warehouse",
          trend: Math.random() > 0.5 ? "down" : "stable",
        },
      ]
      setMetrics(newMetrics)
      setLastUpdate(new Date().toLocaleTimeString())
    }

    updateMetrics()
    const interval = setInterval(updateMetrics, 3000)
    return () => clearInterval(interval)
  }, [])

  const healthScore =
    metrics.length > 0 ? Math.round((metrics.filter((m) => m.status === "online").length / metrics.length) * 100) : 100

  const getHealthStatus = (score: number) => {
    if (score >= 95) return { label: "Healthy", color: "text-green-400", bg: "bg-green-500/10" }
    if (score >= 80) return { label: "Stable", color: "text-yellow-400", bg: "bg-yellow-500/10" }
    return { label: "Degraded", color: "text-red-400", bg: "bg-red-500/10" }
  }

  const health = getHealthStatus(healthScore)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-primary" />
              <CardTitle>API Data Status & Monitoring</CardTitle>
            </div>
            <CardDescription>Real-time data pipeline performance metrics</CardDescription>
          </div>
          <div className={`rounded-lg px-4 py-2 ${health.bg}`}>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${health.color.replace("text-", "bg-")}`} />
              <span className={`text-sm font-semibold ${health.color}`}>
                {health.label} ({healthScore}%)
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* System health overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <HealthCard label="System Health" value={`${healthScore}%`} status={health} />
          <HealthCard
            label="Active Sensors"
            value="1,247"
            status={
              metrics.find((m) => m.id === "sensors")?.status === "online"
                ? { label: "Connected", color: "text-green-400", bg: "bg-green-500/10" }
                : { label: "Issues", color: "text-red-400", bg: "bg-red-500/10" }
            }
          />
          <HealthCard
            label="Kafka Throughput"
            value="142K/sec"
            status={
              metrics.find((m) => m.id === "kafka")?.status === "online"
                ? { label: "Streaming", color: "text-green-400", bg: "bg-green-500/10" }
                : { label: "Warning", color: "text-yellow-400", bg: "bg-yellow-500/10" }
            }
          />
        </div>

        {/* Detailed metrics grid */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Performance Metrics</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {metrics.map((metric) => (
              <StatusCard key={metric.id} metric={metric} />
            ))}
          </div>
        </div>

        {/* Alert summary */}
        {metrics.some((m) => m.status !== "online") && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-red-400 mb-1">Active Alerts</h4>
                <p className="text-sm text-muted-foreground">
                  {metrics.filter((m) => m.status !== "online").length} issue(s) detected. Monitor and address critical
                  incidents.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-xs text-muted-foreground text-right pt-2 border-t border-border">
          Last updated: {lastUpdate} (Updates every 3 seconds)
        </div>
      </CardContent>
    </Card>
  )
}

interface StatusCardProps {
  metric: StatusMetric
}

function StatusCard({ metric }: StatusCardProps) {
  const statusConfig = {
    online: { dot: "bg-green-500", dotBg: "bg-green-500/20", borderColor: "border-green-500/20" },
    warning: { dot: "bg-yellow-500", dotBg: "bg-yellow-500/20", borderColor: "border-yellow-500/20" },
    offline: { dot: "bg-red-500", dotBg: "bg-red-500/20", borderColor: "border-red-500/20" },
  }

  const config = statusConfig[metric.status]

  return (
    <div
      className={`bg-muted/30 rounded-lg p-4 border ${config.borderColor} transition-all hover:shadow-lg hover:shadow-current/20`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`${config.dotBg} p-2 rounded text-muted-foreground`}>{metric.icon}</div>
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
          <span className="text-xs font-semibold text-muted-foreground capitalize">{metric.status}</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
      <p className="text-lg font-bold text-foreground mb-2">{metric.value}</p>
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{metric.subtext}</p>
        {metric.trend && (
          <span
            className={`text-xs font-semibold ${metric.trend === "up" ? "text-green-400" : metric.trend === "down" ? "text-green-400" : "text-blue-400"}`}
          >
            {metric.trend === "up" ? "↑" : metric.trend === "down" ? "↓" : "→"}
          </span>
        )}
      </div>
    </div>
  )
}

interface HealthCardProps {
  label: string
  value: string
  status: { label: string; color: string; bg: string }
}

function HealthCard({ label, value, status }: HealthCardProps) {
  return (
    <div className={`rounded-lg p-4 border border-border ${status.bg}`}>
      <p className="text-xs text-muted-foreground mb-2">{label}</p>
      <p className="text-2xl font-bold text-foreground mb-2">{value}</p>
      <p className={`text-xs font-semibold ${status.color}`}>{status.label}</p>
    </div>
  )
}
