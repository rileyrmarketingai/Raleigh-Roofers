'use client'

import { useState, useEffect } from 'react'
import { Phone, X } from 'lucide-react'

export default function EmergencyCallButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  // Show button after 3 seconds of page load
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Mobile Emergency Call Button */}
      <div className="fixed bottom-6 right-6 z-30 md:hidden">
        <div className={`transition-all duration-300 ${isExpanded ? 'scale-100' : 'scale-0'}`}>
          <div className="absolute bottom-20 right-0 bg-white rounded-lg shadow-xl p-4 w-64">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-slate-900">Emergency Service</h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              24/7 emergency response available. Call now for immediate assistance.
            </p>
            <a
              href="tel:+19195551234"
              className="block w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg text-center transition"
            >
              <Phone className="w-5 h-5 inline mr-2" />
              Call Now
            </a>
          </div>
        </div>

        {/* Main Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition transform hover:scale-110 animate-bounce"
        >
          <Phone className="w-6 h-6" />
        </button>
      </div>

      {/* Desktop Emergency Call Button */}
      <div className="hidden md:fixed md:bottom-6 md:right-6 md:z-30 md:flex">
        <a
          href="tel:+19195551234"
          className="bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition transform hover:scale-110 flex items-center gap-2 px-6"
        >
          <Phone className="w-6 h-6" />
          <span className="font-bold">Emergency Call</span>
        </a>
      </div>
    </>
  )
}
