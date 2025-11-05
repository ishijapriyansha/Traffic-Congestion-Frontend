"use client"

import { useEffect, useRef, useState } from "react"
import { ZonePopover } from "./zone-popover"

interface TrafficZone {
  id: string
  name: string
  congestion: number
  avgSpeed: number
  activeVehicles: number
  lastUpdated: string
}

export function MapView() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedZone, setSelectedZone] = useState<TrafficZone | null>(null)
  const [zones, setZones] = useState<TrafficZone[]>([])

  useEffect(() => {
    const mockZones: TrafficZone[] = Array.from({ length: 16 }, (_, i) => ({
      id: `zone-${i + 1}`,
      name: `Zone ${String.fromCharCode(65 + (i % 4))}${Math.floor(i / 4) + 1}`,
      congestion: Math.floor(Math.random() * 100),
      avgSpeed: Math.floor(Math.random() * 60 + 10),
      activeVehicles: Math.floor(Math.random() * 500 + 50),
      lastUpdated: new Date().toLocaleTimeString(),
    }))
    setZones(mockZones)

    const interval = setInterval(() => {
      setZones((prev) =>
        prev.map((zone) => ({
          ...zone,
          congestion: Math.max(0, Math.min(100, zone.congestion + (Math.random() - 0.5) * 10)),
          avgSpeed: Math.max(10, Math.min(70, zone.avgSpeed + (Math.random() - 0.5) * 5)),
          activeVehicles: Math.max(50, Math.min(500, zone.activeVehicles + Math.floor((Math.random() - 0.5) * 50))),
          lastUpdated: new Date().toLocaleTimeString(),
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getCongestionColor = (congestion: number) => {
    if (congestion < 25) return "from-green-500/80 to-green-600"
    if (congestion < 40) return "from-yellow-500/80 to-yellow-600"
    if (congestion < 60) return "from-orange-500/80 to-orange-600"
    return "from-red-500/80 to-red-600"
  }

  return (
    <div
      ref={containerRef}
      className="w-full bg-gradient-to-br from-slate-900 to-slate-950 rounded-lg relative overflow-auto"
      style={{ minHeight: "400px", maxHeight: "600px" }}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 p-3 sm:p-6 w-full h-full items-center">
        {zones.map((zone) => (
          <button
            key={zone.id}
            onClick={() => setSelectedZone(zone)}
            className={`bg-gradient-to-br ${getCongestionColor(zone.congestion)} rounded-lg border-2 border-slate-700 transition-all hover:scale-110 hover:border-white cursor-pointer flex flex-col items-center justify-center p-2 sm:p-3 min-h-16 sm:min-h-20 group`}
          >
            <p className="text-white text-xs font-bold mb-0.5 sm:mb-1">{zone.name}</p>
            <p className="text-white text-sm font-bold">{Math.round(zone.congestion)}%</p>
            <p className="text-white text-xs opacity-80 group-hover:opacity-100">{zone.avgSpeed} km/h</p>
          </button>
        ))}
      </div>

      {selectedZone && <ZonePopover zone={selectedZone} onClose={() => setSelectedZone(null)} />}
    </div>
  )
}
