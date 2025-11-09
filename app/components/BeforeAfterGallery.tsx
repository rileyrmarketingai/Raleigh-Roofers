'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Project {
  id: number
  title: string
  service: string
  before: string
  after: string
  description: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Storm Damage Restoration',
    service: 'Emergency Repair',
    before: '/images/hero-bg.png',
    after: '/images/hero-bg.png',
    description: 'Severe hail damage repaired in 2 days'
  },
  {
    id: 2,
    title: 'Complete Roof Replacement',
    service: 'Roof Replacement',
    before: '/images/hero-bg.png',
    after: '/images/hero-bg.png',
    description: '25-year-old roof replaced with premium materials'
  },
  {
    id: 3,
    title: 'Leak Repair & Prevention',
    service: 'Roof Repair',
    before: '/images/hero-bg.png',
    after: '/images/hero-bg.png',
    description: 'Water damage fixed and prevented with new flashing'
  },
  {
    id: 4,
    title: 'Wind Damage Recovery',
    service: 'Emergency Repair',
    before: '/images/hero-bg.png',
    after: '/images/hero-bg.png',
    description: 'Hurricane damage repaired and reinforced'
  }
]

export default function BeforeAfterGallery() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)
  const [selectedService, setSelectedService] = useState('All')

  const services = ['All', 'Emergency Repair', 'Roof Replacement', 'Roof Repair']
  const filteredProjects = selectedService === 'All' 
    ? projects 
    : projects.filter(p => p.service === selectedService)

  const current = filteredProjects[currentIndex] || projects[0]

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length)
    setSliderPosition(50)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length)
    setSliderPosition(50)
  }

  const handleSliderChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, percentage)))
  }

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            See Our Work in Action
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Real before & after photos from satisfied customers
          </p>

          {/* Service Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {services.map((service) => (
              <button
                key={service}
                onClick={() => {
                  setSelectedService(service)
                  setCurrentIndex(0)
                  setSliderPosition(50)
                }}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  selectedService === service
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        {/* Before/After Slider */}
        <div className="mb-8">
          <div
            className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden cursor-col-resize bg-slate-200 group"
            onClick={handleSliderChange}
          >
            {/* After Image (Background) */}
            <div className="absolute inset-0">
              <Image
                src={current.after}
                alt="After"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
            </div>

            {/* Before Image (Overlay) */}
            <div
              className="absolute inset-0 overflow-hidden transition-all"
              style={{ width: `${sliderPosition}%` }}
            >
              <Image
                src={current.before}
                alt="Before"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20"></div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white transition-all"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg">
                <div className="flex gap-1">
                  <ChevronLeft className="w-5 h-5 text-blue-600" />
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-black/50 text-white px-4 py-2 rounded-lg font-semibold">
              Before
            </div>
            <div className="absolute top-4 right-4 bg-black/50 text-white px-4 py-2 rounded-lg font-semibold">
              After
            </div>
          </div>

          {/* Project Info */}
          <div className="mt-6 bg-slate-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{current.title}</h3>
            <p className="text-slate-600 mb-2">{current.description}</p>
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
              {current.service}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition transform hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex gap-2">
            {filteredProjects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx)
                  setSliderPosition(50)
                }}
                className={`w-3 h-3 rounded-full transition ${
                  idx === currentIndex ? 'bg-blue-600 w-8' : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition transform hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <p className="text-center text-slate-600 mt-6">
          Project {currentIndex + 1} of {filteredProjects.length}
        </p>
      </div>
    </section>
  )
}
