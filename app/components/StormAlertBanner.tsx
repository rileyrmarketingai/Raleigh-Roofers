'use client'

import { useState, useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'

export default function StormAlertBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [isStormActive, setIsStormActive] = useState(true)

  // In production, this would check real weather data
  useEffect(() => {
    // Simulate checking for active storms
    const hasActiveStorm = Math.random() > 0.5 // 50% chance for demo
    setIsStormActive(hasActiveStorm)
  }, [])

  if (!isVisible || !isStormActive) return null

  return (
    <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-4 shadow-lg z-40 animate-pulse">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <AlertTriangle className="w-6 h-6 flex-shrink-0" />
          <div>
            <p className="font-bold text-lg">⚡ Storm Alert Active</p>
            <p className="text-sm text-red-100">Severe weather in Raleigh area. 24/7 emergency response available.</p>
          </div>
        </div>

        <div className="flex gap-3 flex-shrink-0">
          <a
            href="tel:+19195551234"
            className="bg-white text-red-600 hover:bg-red-50 font-bold px-6 py-2 rounded-lg transition whitespace-nowrap"
          >
            Call Now
          </a>
          <button
            onClick={() => setIsVisible(false)}
            className="text-white hover:text-red-100 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  )
}
