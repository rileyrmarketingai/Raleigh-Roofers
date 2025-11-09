'use client'

import { useState } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Question {
  id: number
  question: string
  icon: string
}

const questions: Question[] = [
  { id: 1, question: 'Missing or damaged shingles?', icon: '🔨' },
  { id: 2, question: 'Visible leaks or water stains?', icon: '💧' },
  { id: 3, question: 'Roof is 15+ years old?', icon: '📅' },
  { id: 4, question: 'Sagging or uneven roof line?', icon: '📉' },
  { id: 5, question: 'Granules in gutters?', icon: '🪨' },
  { id: 6, question: 'Moss or algae growth?', icon: '🌿' }
]

export default function RoofDamageChecker() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')

  const handleAnswer = (id: number, value: boolean) => {
    setAnswers(prev => ({ ...prev, [id]: value }))
  }

  const yesCount = Object.values(answers).filter(Boolean).length
  const totalAnswered = Object.keys(answers).length

  const handleSubmit = () => {
    if (email && totalAnswered === questions.length) {
      setSubmitted(true)
      // In production, send to backend
      console.log('Damage check submitted:', { answers, email, yesCount })
    }
  }

  if (submitted) {
    return (
      <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-slate-50">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white p-12 rounded-lg shadow-lg">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-slate-900 mb-4">
              Assessment Complete!
            </h3>
            <p className="text-lg text-slate-600 mb-6">
              {yesCount === 0 && "Your roof looks to be in good condition! Regular maintenance is still recommended."}
              {yesCount > 0 && yesCount <= 2 && "Your roof may need some attention. We recommend a professional inspection."}
              {yesCount > 2 && "Your roof needs immediate attention. Contact us for an emergency inspection!"}
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <p className="text-slate-600 mb-2">We've sent a detailed assessment to:</p>
              <p className="font-semibold text-slate-900">{email}</p>
            </div>
            <Button
              onClick={() => {
                setSubmitted(false)
                setAnswers({})
                setEmail('')
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3"
            >
              Take Assessment Again
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-slate-50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Free Roof Damage Checker
          </h2>
          <p className="text-xl text-slate-600">
            Answer a few quick questions to assess your roof's condition
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          {/* Questions */}
          <div className="space-y-4 mb-8">
            {questions.map((q) => (
              <div key={q.id} className="border border-slate-200 rounded-lg p-4 hover:border-blue-400 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{q.icon}</span>
                    <label className="text-lg font-semibold text-slate-900 cursor-pointer">
                      {q.question}
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAnswer(q.id, true)}
                      className={`px-4 py-2 rounded-lg font-semibold transition ${
                        answers[q.id] === true
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => handleAnswer(q.id, false)}
                      className={`px-4 py-2 rounded-lg font-semibold transition ${
                        answers[q.id] === false
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-slate-600">Progress</span>
              <span className="text-sm font-semibold text-slate-600">{totalAnswered}/{questions.length}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${(totalAnswered / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Risk Assessment */}
          {totalAnswered === questions.length && (
            <div className={`p-4 rounded-lg mb-8 ${
              yesCount === 0 ? 'bg-green-50 border border-green-200' :
              yesCount <= 2 ? 'bg-yellow-50 border border-yellow-200' :
              'bg-red-50 border border-red-200'
            }`}>
              <div className="flex gap-3">
                <AlertCircle className={`w-6 h-6 flex-shrink-0 ${
                  yesCount === 0 ? 'text-green-600' :
                  yesCount <= 2 ? 'text-yellow-600' :
                  'text-red-600'
                }`} />
                <div>
                  <p className={`font-bold ${
                    yesCount === 0 ? 'text-green-900' :
                    yesCount <= 2 ? 'text-yellow-900' :
                    'text-red-900'
                  }`}>
                    {yesCount === 0 && 'Your roof appears to be in good condition'}
                    {yesCount > 0 && yesCount <= 2 && 'Your roof may need attention'}
                    {yesCount > 2 && 'Your roof needs immediate attention!'}
                  </p>
                  <p className={`text-sm mt-1 ${
                    yesCount === 0 ? 'text-green-700' :
                    yesCount <= 2 ? 'text-yellow-700' :
                    'text-red-700'
                  }`}>
                    {yesCount} of {questions.length} warning signs detected
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Email Input */}
          {totalAnswered === questions.length && (
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Email Address (for detailed report)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          )}

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={totalAnswered !== questions.length || !email}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-lg transition"
          >
            {totalAnswered === questions.length ? 'Get My Roof Assessment' : 'Answer All Questions to Continue'}
          </Button>
        </div>
      </div>
    </section>
  )
}
