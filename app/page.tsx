'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Star, Phone, Shield, Clock, Award, CheckCircle2, MapPin, Users } from 'lucide-react'
import { useState } from 'react'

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
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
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
                <p className="text-xs text-slate-600">Since 2004</p>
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
            <div className="hidden md:block">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-6 py-2 rounded-lg transition"
              >
                Get Free Estimate
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t">
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left py-2 text-slate-700 hover:text-blue-600"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className="block w-full text-left py-2 text-slate-700 hover:text-blue-600"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="block w-full text-left py-2 text-slate-700 hover:text-blue-600"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left py-2 text-slate-700 hover:text-blue-600"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-white font-bold"
              >
                Get Free Estimate
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.png"
            alt="Professional roofing background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="mb-6 inline-block">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span className="text-white font-semibold">4.8★ Rating • 321+ Reviews</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Raleigh's Most Trusted Roofers
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
            A+ BBB Rated • 24/7 Emergency Response • 20+ Years Protecting Triangle Homes
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 text-lg rounded-lg transition transform hover:scale-105"
            >
              Get Free Estimate
            </Button>
            <a
              href="tel:+19195551234"
              className="bg-white/20 hover:bg-white/30 text-white font-bold px-8 py-3 text-lg rounded-lg transition border border-white/40 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <Award className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">A+ BBB Rating</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <Clock className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">24/7 Emergency</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <Shield className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">50-Year Warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Complete Roofing Solutions
            </h2>
            <p className="text-xl text-slate-600">
              From emergency repairs to full replacements, we handle it all
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Emergency Roof Repair',
                description: 'Storm damage? We respond 24/7 to protect your home from further damage.',
                icon: '🚨'
              },
              {
                title: 'Roof Replacement',
                description: 'Complete roof replacement with 50-year warranty and premium materials.',
                icon: '🏠'
              },
              {
                title: 'Gutter Installation',
                description: 'Custom gutters and downspouts to protect your home\'s foundation.',
                icon: '💧'
              },
              {
                title: 'Roof Inspection',
                description: 'Free professional inspection to assess your roof\'s condition.',
                icon: '🔍'
              },
              {
                title: 'Siding & Windows',
                description: 'Complete exterior solutions to enhance your home\'s protection and beauty.',
                icon: '🪟'
              },
              {
                title: 'Insurance Claims',
                description: 'We handle the paperwork and work directly with your insurance company.',
                icon: '📋'
              }
            ].map((service, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition border-0 bg-white">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Choose Raleigh Roofers?
              </h2>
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
                ].map((reason, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <p className="text-slate-700 text-lg">{reason}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/hero-bg.png"
                alt="Professional roofing work"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-16 text-center">
            Our Simple Process
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Free Inspection',
                description: 'We assess your roof and provide a detailed, transparent estimate with no hidden fees.'
              },
              {
                step: '2',
                title: 'Expert Installation',
                description: 'Our certified team uses premium materials and proven techniques for lasting results.'
              },
              {
                step: '3',
                title: 'Guaranteed Results',
                description: 'We stand behind our work with industry-leading warranties and exceptional service.'
              }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-md h-full">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 text-lg">{item.description}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 bg-blue-600 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              4.8★ Rating from 321+ Reviews
            </h2>
            <p className="text-xl text-slate-600">
              See what our satisfied customers have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Jhordan Avery',
                text: 'Best roofing contractor in the area. Our new roof was done in two days and it looks incredible. William made the whole process easy to understand.',
                rating: 5
              },
              {
                name: 'Sumayyah Paden',
                text: 'I trust Raleigh Roofers LLC with my home. Their roof replacement work is flawless. William ensured everything was done to code and with quality.',
                rating: 5
              },
              {
                name: 'Jack Thompson',
                text: 'From quote to clean-up, Raleigh Roofers LLC delivered. Our roof leak is fixed and William explained everything in detail. They\'re the best!',
                rating: 5
              }
            ].map((review, idx) => (
              <Card key={idx} className="p-8 border-0 bg-slate-50">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 italic">"{review.text}"</p>
                <p className="font-bold text-slate-900">— {review.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Protect Your Home?
          </h2>
          <p className="text-xl text-white/90 mb-12">
            Get your free roofing estimate today. No obligation, no hidden fees.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <a
              href="tel:+19195551234"
              className="bg-white text-blue-600 hover:bg-slate-100 font-bold py-4 px-8 rounded-lg text-lg transition transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <Phone className="w-6 h-6" />
              Call Now: (919) 555-1234
            </a>
            <a
              href="mailto:raleighroofers@gmail.com"
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition transform hover:scale-105"
            >
              Email for Free Estimate
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
            <div className="grid md:grid-cols-3 gap-8 text-white">
              <div>
                <Clock className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                <p className="font-semibold">24/7 Emergency Service</p>
                <p className="text-sm text-white/80">Available anytime, day or night</p>
              </div>
              <div>
                <MapPin className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                <p className="font-semibold">Serving Raleigh & Triangle</p>
                <p className="text-sm text-white/80">8805 Ashdown Court, Raleigh, NC</p>
              </div>
              <div>
                <Users className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                <p className="font-semibold">321+ Happy Customers</p>
                <p className="text-sm text-white/80">A+ BBB Rating Since 2016</p>
              </div>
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
                <li><a href="#services" className="hover:text-white transition">Roof Repair</a></li>
                <li><a href="#services" className="hover:text-white transition">Roof Replacement</a></li>
                <li><a href="#services" className="hover:text-white transition">Emergency Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#why-us" className="hover:text-white transition">About Us</a></li>
                <li><a href="#reviews" className="hover:text-white transition">Reviews</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-slate-400 mb-2">
                <a href="tel:+19195551234" className="hover:text-white transition">(919) 555-1234</a>
              </p>
              <p className="text-slate-400">
                <a href="mailto:raleighroofers@gmail.com" className="hover:text-white transition">raleighroofers@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Raleigh Roofers LLC. All rights reserved. A+ BBB Rated.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
