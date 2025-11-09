'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Star, Phone, Shield, Clock, Award, CheckCircle2, MapPin, Users } from 'lucide-react'
import { useState } from 'react'
import BeforeAfterGallery from './components/BeforeAfterGallery'
import RoofDamageChecker from './components/RoofDamageChecker'
import VideoTestimonials from './components/VideoTestimonials'
import StormAlertBanner from './components/StormAlertBanner'
import EmergencyCallButton from './components/EmergencyCallButton'
import SocialProof from './components/SocialProof'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Scroll to section handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Storm Alert Banner */}
      <StormAlertBanner />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-40 pt-12 md:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="Raleigh Roofers Logo"
                width={50}
                height={50}
                className="h-12 w-12"
              />
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-slate-900">Raleigh Roofers</h1>
                <p className="text-xs text-slate-600">Over 20 Years</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('services')}
                className="text-slate-700 hover:text-blue-600 font-medium transition"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className="text-slate-700 hover:text-blue-600 font-medium transition"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="text-slate-700 hover:text-blue-600 font-medium transition"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-slate-700 hover:text-blue-600 font-medium transition"
              >
                Contact
              </button>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('contact')}
              className="hidden md:block bg-amber-500 hover:bg-amber-600 text-white font-bold px-6 py-2 rounded-lg transition"
            >
              Get Free Estimate
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-900"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded"
              >
                Contact
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-20 px-4 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero-bg.png"
            alt="Hero Background"
            fill
            className="object-cover"
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            {/* Trust Badge */}
            <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 mb-6">
              <span className="text-amber-400 font-bold">⭐ 4.8★ Rating • 321+ Reviews</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Raleigh's Most Trusted Roofers
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-slate-200 mb-8">
              A+ BBB Rated • 24/7 Emergency Response • 20+ Years Protecting Triangle Homes
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-4 rounded-lg transition transform hover:scale-105"
              >
                Get Free Estimate
              </button>
              <a
                href="tel:+19194222442"
                className="border-2 border-white hover:bg-white hover:text-blue-900 text-white font-bold px-8 py-4 rounded-lg transition"
              >
                📞 Call Now
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
                <div className="text-2xl mb-2">🏆</div>
                <p className="font-semibold">A+ BBB Rating</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
                <div className="text-2xl mb-2">⏰</div>
                <p className="font-semibold">24/7 Emergency</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
                <div className="text-2xl mb-2">🛡️</div>
                <p className="font-semibold">50-Year Warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-4">
            Complete Roofing Solutions
          </h2>
          <p className="text-center text-xl text-slate-600 mb-12">
            From emergency repairs to full replacements, we handle it all
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🚨',
                title: 'Emergency Roof Repair',
                description: 'Storm damage? We respond 24/7 to protect your home from further damage.'
              },
              {
                icon: '🏠',
                title: 'Roof Replacement',
                description: 'Complete roof replacement with 50-year warranty and premium materials.'
              },
              {
                icon: '💧',
                title: 'Gutter Installation',
                description: "Custom gutters and downspouts to protect your home's foundation."
              },
              {
                icon: '🔍',
                title: 'Roof Inspection',
                description: "Free professional inspection to assess your roof's condition."
              },
              {
                icon: '🪟',
                title: 'Siding & Windows',
                description: "Complete exterior solutions to enhance your home's protection and beauty."
              },
              {
                icon: '📋',
                title: 'Insurance Claims',
                description: 'We handle the paperwork and work directly with your insurance company.'
              }
            ].map((service, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <BeforeAfterGallery />

      {/* Why Us Section */}
      <section id="why-us" className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-12">
            Why Choose Raleigh Roofers?
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {[
                'A+ BBB Rating since 2016 — proven reliability and integrity',
                '4.8★ rating from 321+ verified customer reviews',
                '20+ years of local roofing expertise in North Carolina',
                '24/7 emergency response for storm damage',
                '50-year warranty on full roof replacements',
                'Direct insurance claim handling',
                'Free professional inspections and estimates',
                'Licensed, insured, and certified contractors'
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <p className="text-slate-700 font-medium">{item}</p>
                </div>
              ))}
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/hero-bg.png"
                alt="Why Us"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-12">
            Our Simple Process
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '1',
                title: 'Free Inspection',
                description: 'We assess your roof and provide a detailed, transparent estimate with no hidden fees.'
              },
              {
                number: '2',
                title: 'Expert Installation',
                description: 'Our certified team uses premium materials and proven techniques for lasting results.'
              },
              {
                number: '3',
                title: 'Guaranteed Results',
                description: 'We stand behind our work with industry-leading warranties and exceptional service.'
              }
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roof Damage Checker */}
      <RoofDamageChecker />

      {/* Video Testimonials */}
      <VideoTestimonials />

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-4">
            4.8★ Rating from 321+ Reviews
          </h2>
          <p className="text-center text-xl text-slate-600 mb-12">
            See what our satisfied customers have to say
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Jhordan Avery',
                quote: 'Best roofing contractor in the area. Our new roof was done in two days and it looks incredible. William made the whole process easy to understand.'
              },
              {
                name: 'Sumayyah Paden',
                quote: "I trust Raleigh Roofers LLC with my home. Their roof replacement work is flawless. William ensured everything was done to code and with quality."
              },
              {
                name: 'Jack Thompson',
                quote: "From quote to clean-up, Raleigh Roofers LLC delivered. Our roof leak is fixed and William explained everything in detail. They're the best!"
              }
            ].map((review, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 italic">"{review.quote}"</p>
                <p className="font-bold text-slate-900">— {review.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Protect Your Home?
          </h2>
          <p className="text-xl mb-12 text-blue-100">
            Get your free roofing estimate today. No obligation, no hidden fees.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <a
              href="tel:+19194222442"
              className="bg-white text-blue-600 hover:bg-slate-100 font-bold px-8 py-4 rounded-lg transition transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Phone className="w-6 h-6" />
              Call Now: (919) 422-2442
            </a>
            <a
              href="mailto:raleighroofers@gmail.com"
              className="bg-white text-blue-600 hover:bg-slate-100 font-bold px-8 py-4 rounded-lg transition transform hover:scale-105"
            >
              Email for Free Estimate
            </a>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Clock className="w-8 h-8 mx-auto mb-3" />
              <p className="font-semibold mb-2">24/7 Emergency Service</p>
              <p className="text-sm text-blue-100">Available anytime, day or night</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <MapPin className="w-8 h-8 mx-auto mb-3" />
              <p className="font-semibold mb-2">Serving Raleigh & Triangle</p>
              <p className="text-sm text-blue-100">8805 Ashdown Court, Raleigh, NC 27613</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Users className="w-8 h-8 mx-auto mb-3" />
              <p className="font-semibold mb-2">321+ Happy Customers</p>
              <p className="text-sm text-blue-100">A+ BBB Rating Since 2016</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Raleigh Roofers</h3>
              <p className="text-slate-400">Professional roofing services for Raleigh and the Triangle area.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Roof Repair</a></li>
                <li><a href="#" className="hover:text-white transition">Roof Replacement</a></li>
                <li><a href="#" className="hover:text-white transition">Emergency Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Reviews</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-slate-400 mb-2">(919) 422-2442</p>
              <p className="text-slate-400">raleighroofers@gmail.com</p>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>© 2024 Raleigh Roofers LLC. All rights reserved. A+ BBB Rated.</p>
          </div>
        </div>
      </footer>

      {/* Emergency Call Button */}
      <EmergencyCallButton />

      {/* Social Proof Notifications */}
      <SocialProof />
    </div>
  )
}
