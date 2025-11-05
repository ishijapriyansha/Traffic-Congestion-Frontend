"use client"

import { X, AlertCircle, Zap, Users } from "lucide-react"

interface TrafficZone {
  id: string
  name: string
  congestion: number
  avgSpeed: number
  activeVehicles: number
  lastUpdated: string
}

interface ZonePopoverProps {
  zone: TrafficZone
  onClose: () => void
}

export function ZonePopover({ zone, onClose }: ZonePopoverProps) {
  const getCongestionStatus = (congestion: number) => {
    if (congestion < 25) return { label: "Smooth", color: "bg-green-500", textColor: "text-green-400" }
    if (congestion < 40) return { label: "Moderate", color: "bg-yellow-500", textColor: "text-yellow-400" }
    if (congestion < 60) return { label: "Heavy", color: "bg-orange-500", textColor: "text-orange-400" }
    return { label: "Severe", color: "bg-red-500", textColor: "text-red-400" }
  }

  const status = getCongestionStatus(zone.congestion)

  return (
    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-lg shadow-2xl max-w-sm w-full mx-4 border border-slate-700">
        {/* Header */}
        <div
          className={`bg-gradient-to-r ${status.textColor === "text-green-400" ? "from-green-900/30" : status.textColor === "text-yellow-400" ? "from-yellow-900/30" : status.textColor === "text-orange-400" ? "from-orange-900/30" : "from-red-900/30"} p-4 flex items-center justify-between border-b border-slate-700`}
        >
          <h3 className="text-lg font-bold text-white">{zone.name} Details</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Status badge */}
          <div className="flex items-center justify-between">
            <span className="text-slate-300 font-semibold">Status</span>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.color}/20 border border-current`}>
              <div className={`w-2 h-2 rounded-full ${status.color}`} />
              <span className={status.textColor}>{status.label}</span>
            </div>
          </div>

          {/* Congestion metric */}
          <div className="bg-slate-900/50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Congestion Index</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{Math.round(zone.congestion)}%</span>
              <span className="text-sm text-slate-500">of capacity</span>
            </div>
            <div className="mt-2 bg-slate-800 rounded h-2 overflow-hidden">
              <div className={`h-full transition-all ${status.color}`} style={{ width: `${zone.congestion}%` }} />
            </div>
          </div>

          {/* Speed metric */}
          <div className="bg-slate-900/50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Average Speed</span>
            </div>
            <span className="text-2xl font-bold text-blue-400">{zone.avgSpeed} km/h</span>
          </div>

          {/* Active vehicles */}
          <div className="bg-slate-900/50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Active Vehicles</span>
            </div>
            <span className="text-2xl font-bold text-purple-400">{zone.activeVehicles}</span>
          </div>

          {/* Last updated */}
          <div className="text-xs text-slate-500 text-center pt-2 border-t border-slate-700">
            Last updated: {zone.lastUpdated}
          </div>
        </div>
      </div>
    </div>
  )
}
