'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 'student-1',
    name: 'Priya Sharma',
    role: 'Engineering Student',
    avatar: 'PS',
    color: 'from-cyan-500 to-blue-500',
    quote:
      'AARADHYA AI has completely transformed how I study. I can ask complex questions, get instant explanations, and even have it summarize entire chapters. My grades improved significantly!',
    rating: 5,
  },
  {
    id: 'developer-1',
    name: 'Rohan Mehta',
    role: 'Full-Stack Developer',
    avatar: 'RM',
    color: 'from-purple-500 to-cyan-500',
    quote:
      'As a developer, I use AARADHYA AI daily for productivity and automation tasks. It helps me draft code comments, automate repetitive file tasks, and stays out of my way when I need focus time.',
    rating: 5,
  },
  {
    id: 'professional-1',
    name: 'Anjali Verma',
    role: 'Business Professional',
    avatar: 'AV',
    color: 'from-green-500 to-teal-500',
    quote:
      'Simple, effective, and powerful. AARADHYA AI handles my meeting prep, document scanning with OCR, and even drafts emails for me. It feels like having a smart assistant always on standby.',
    rating: 5,
  },
  {
    id: 'teacher-1',
    name: 'Dr. Suresh Kumar',
    role: 'High School Teacher',
    avatar: 'SK',
    color: 'from-orange-500 to-yellow-500',
    quote:
      'I use the OCR feature to digitize handwritten student notes and the AI to generate quiz questions. AARADHYA AI has saved me hours every week and made teaching more dynamic.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(i => (i + 1) % testimonials.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent(i => (i === 0 ? testimonials.length - 1 : i - 1))
  const next = () => setCurrent(i => (i + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <section id="testimonials" className="py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">
            Testimonials
          </p>
          <h2 className="section-heading gradient-text mb-5">
            Loved by Users<br />Worldwide
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.45 }}
              className="glass-card p-10 text-center"
            >
              {/* Quote icon */}
              <div className="flex justify-center mb-6">
                <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Quote className="w-6 h-6 text-accent" />
                </div>
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-accent text-lg">★</span>
                ))}
              </div>

              {/* Quote text */}
              <p className="text-lg text-white/90 leading-relaxed italic mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-bold text-white`}
                >
                  {t.avatar}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-muted-text text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            id="testimonial-prev-btn"
            onClick={prev}
            className="absolute -left-6 top-1/2 -translate-y-1/2 w-11 h-11 glass-card rounded-full flex items-center justify-center hover:border-accent/40 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            id="testimonial-next-btn"
            onClick={next}
            className="absolute -right-6 top-1/2 -translate-y-1/2 w-11 h-11 glass-card rounded-full flex items-center justify-center hover:border-accent/40 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              id={`testimonial-dot-${i}`}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'w-6 h-2 bg-accent' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* Background testimonials (blurred) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  )
}
