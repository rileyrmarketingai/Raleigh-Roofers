'use client'

import { useState, useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'

interface ProofItem {
  id: number
  type: 'lead' | 'review' | 'call'
  message: string
  time: string
}

const proofMessages = [
  { type: 'lead' as const, message: 'Sarah M. requested a free estimate' },
  { type: 'review' as const, message: 'New 5-star review from James R.' },
  { type: 'call' as const, message: 'Emergency call received - responding now' },
  { type: 'lead' as const, message: 'Mike T. booked a roof inspection' },
  { type: 'review' as const, message: 'Emily C. left a positive review' },
  { type: 'call' as const, message: 'Storm damage call - dispatching team' },
]

export default function SocialProof() {
  const [proofs, setProofs] = useState<ProofItem[]>([])

  useEffect(() => {
    // Add proof items with staggered timing
    let index = 0
    const interval = setInterval(() => {
      if (index < proofMessages.length) {
        const message = proofMessages[index]
        setProofs(prev => [
          {
            id: Date.now(),
            type: message.type,
            message: message.message,
            time: 'just now'
          },
          ...prev.slice(0, 2) // Keep only 3 visible
        ])
        index++
      } else {
        index = 0 // Loop back
      }
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const getIcon = (type: string) => {
    switch (type) {
      case 'lead':
        return '📋'
      case 'review':
        return '⭐'
      case 'call':
        return '📞'
      default:
        return '✓'
    }
  }

  const getColor = (type: string) => {
    switch (type) {
      case 'lead':
        return 'bg-blue-50 border-blue-200'
      case 'review':
        return 'bg-amber-50 border-amber-200'
      case 'call':
        return 'bg-red-50 border-red-200'
      default:
        return 'bg-slate-50 border-slate-200'
    }
  }

  return (
    <div className="fixed bottom-24 left-4 right-4 md:left-auto md:right-6 md:w-80 z-20 space-y-2 pointer-events-none">
      {proofs.map((proof) => (
        <div
          key={proof.id}
          className={`${getColor(proof.type)} border rounded-lg p-3 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-300 pointer-events-auto`}
        >
          <div className="flex gap-3 items-start">
            <span className="text-xl flex-shrink-0">{getIcon(proof.type)}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {proof.message}
              </p>
              <p className="text-xs text-slate-600">{proof.time}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
