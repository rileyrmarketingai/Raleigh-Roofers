'use client'

import { useState } from 'react'
import { Play, Star } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  title: string
  rating: number
  quote: string
  videoThumbnail: string
  videoUrl: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    title: 'Homeowner, North Raleigh',
    rating: 5,
    quote: 'Professional, punctual, and perfect work. They replaced our entire roof in just 2 days!',
    videoThumbnail: '/images/hero-bg.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 2,
    name: 'James Rodriguez',
    title: 'Business Owner, Downtown Raleigh',
    rating: 5,
    quote: 'Best commercial roofing contractor we\'ve worked with. Highly recommend for any business.',
    videoThumbnail: '/images/hero-bg.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 3,
    name: 'Emily Chen',
    title: 'Homeowner, South Raleigh',
    rating: 5,
    quote: 'They handled our insurance claim perfectly. No stress, no hassle. Just great service!',
    videoThumbnail: '/images/hero-bg.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  }
]

export default function VideoTestimonials() {
  const [selectedVideo, setSelectedVideo] = useState<Testimonial | null>(null)

  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Hear From Our Customers
          </h2>
          <p className="text-xl text-slate-600">
            Watch real video testimonials from satisfied homeowners and business owners
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
              {/* Video Thumbnail */}
              <div
                className="relative h-48 bg-slate-900 cursor-pointer group overflow-hidden"
                onClick={() => setSelectedVideo(testimonial)}
              >
                <img
                  src={testimonial.videoThumbnail}
                  alt={testimonial.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">
                  <div className="bg-blue-600 hover:bg-blue-700 rounded-full p-4 transform group-hover:scale-110 transition">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="p-6">
                {/* Rating */}
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-700 mb-4 italic">"{testimonial.quote}"</p>

                {/* Name & Title */}
                <div>
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className="bg-white rounded-lg overflow-hidden max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-xl font-bold text-slate-900">{selectedVideo.name}</h3>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-slate-500 hover:text-slate-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Video Player */}
              <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Video Info */}
              <div className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(selectedVideo.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 text-lg">"{selectedVideo.quote}"</p>
                <p className="font-bold text-slate-900">{selectedVideo.name}</p>
                <p className="text-slate-600">{selectedVideo.title}</p>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center bg-blue-600 text-white p-8 rounded-lg">
          <h3 className="text-2xl font-bold mb-2">Ready to Join Our Happy Customers?</h3>
          <p className="mb-6">Get your free roof assessment today</p>
          <button className="bg-white text-blue-600 hover:bg-slate-100 font-bold px-8 py-3 rounded-lg transition">
            Get Free Estimate
          </button>
        </div>
      </div>
    </section>
  )
}
