"use client"

import { useState, useEffect, useCallback } from "react"

export interface TrafficData {
  zones: TrafficZone[]
  predictions: PredictionData
  apiStatus: ApiStatusMetrics
  lastUpdated: Date
}

export interface TrafficZone {
  id: string
  name: string
  congestion: number
  avgSpeed: number
  activeVehicles: number
  lastUpdated: string
}

export interface PredictionData {
  congestionIndex: number
  avgSpeedForecast: number
  trend: "up" | "down"
  zoneForecasts: ZoneForecast[]
}

export interface ZoneForecast {
  zone: string
  hourlyPredictions: number[]
}

export interface ApiStatusMetrics {
  kafkaStatus: "online" | "warning" | "offline"
  sensorsConnected: number
  responseTime: number
  databaseLatency: number
  dataSyncLag: number
  healthScore: number
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

async function fetchTrafficData(): Promise<TrafficData> {
  try {
    // In production, replace with actual API calls:
    // const response = await fetch(`${API_BASE_URL}/traffic/realtime`)

    // Mock data for development
    const zones: TrafficZone[] = Array.from({ length: 16 }, (_, i) => ({
      id: `zone-${i + 1}`,
      name: `Zone ${String.fromCharCode(65 + (i % 4))}${Math.floor(i / 4) + 1}`,
      congestion: Math.floor(Math.random() * 100),
      avgSpeed: Math.floor(Math.random() * 60 + 10),
      activeVehicles: Math.floor(Math.random() * 500 + 50),
      lastUpdated: new Date().toLocaleTimeString(),
    }))

    const predictions: PredictionData = {
      congestionIndex: Math.floor(Math.random() * 100),
      avgSpeedForecast: Math.floor(Math.random() * 60 + 10),
      trend: Math.random() > 0.5 ? "up" : "down",
      zoneForecasts: zones.map((zone) => ({
        zone: zone.name,
        hourlyPredictions: Array.from({ length: 6 }, () => Math.floor(Math.random() * 100)),
      })),
    }

    const apiStatus: ApiStatusMetrics = {
      kafkaStatus: Math.random() > 0.95 ? "warning" : "online",
      sensorsConnected: 1247,
      responseTime: Math.floor(Math.random() * 50 + 120),
      databaseLatency: Math.floor(Math.random() * 20 + 50),
      dataSyncLag: Math.floor(Math.random() * 500 + 100),
      healthScore: Math.floor(Math.random() * 10 + 90),
    }

    return {
      zones,
      predictions,
      apiStatus,
      lastUpdated: new Date(),
    }
  } catch (error) {
    console.error("Failed to fetch traffic data:", error)
    throw error
  }
}

async function fetchHistoricalData(timeWindow: string, region: string) {
  try {
    // In production: const response = await fetch(`${API_BASE_URL}/traffic/history?window=${timeWindow}&region=${region}`)

    const dataPoints: Record<string, Array<any>> = {
      "24h": [
        { time: "00:00", avgCongestion: 15, avgSpeed: 65, incidents: 2, congestionVolume: 450 },
        { time: "04:00", avgCongestion: 8, avgSpeed: 75, incidents: 0, congestionVolume: 240 },
        { time: "08:00", avgCongestion: 45, avgSpeed: 30, incidents: 5, congestionVolume: 1350 },
        { time: "12:00", avgCongestion: 28, avgSpeed: 50, incidents: 2, congestionVolume: 840 },
        { time: "16:00", avgCongestion: 52, avgSpeed: 25, incidents: 8, congestionVolume: 1560 },
        { time: "20:00", avgCongestion: 35, avgSpeed: 40, incidents: 3, congestionVolume: 1050 },
        { time: "24:00", avgCongestion: 12, avgSpeed: 70, incidents: 1, congestionVolume: 360 },
      ],
      "7d": Array.from({ length: 7 }, (_, i) => ({
        time: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
        avgCongestion: Math.floor(Math.random() * 50 + 15),
        avgSpeed: Math.floor(Math.random() * 40 + 30),
        incidents: Math.floor(Math.random() * 30),
        congestionVolume: Math.floor(Math.random() * 2000 + 500),
      })),
      "30d": Array.from({ length: 4 }, (_, i) => ({
        time: `W${i + 1}`,
        avgCongestion: Math.floor(Math.random() * 50 + 15),
        avgSpeed: Math.floor(Math.random() * 40 + 30),
        incidents: Math.floor(Math.random() * 150),
        congestionVolume: Math.floor(Math.random() * 2000 + 500),
      })),
    }

    return dataPoints[timeWindow] || dataPoints["24h"]
  } catch (error) {
    console.error("Failed to fetch historical data:", error)
    throw error
  }
}

export function useTrafficData(refreshInterval = 3000) {
  const [data, setData] = useState<TrafficData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const newData = await fetchTrafficData()
      setData(newData)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Unknown error"))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, refreshInterval)
    return () => clearInterval(interval)
  }, [fetchData, refreshInterval])

  return { data, loading, error, refetch: fetchData }
}

export function useHistoricalData(timeWindow: string, region: string) {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const historicalData = await fetchHistoricalData(timeWindow, region)
        setData(historicalData)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Unknown error"))
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [timeWindow, region])

  return { data, loading, error }
}
