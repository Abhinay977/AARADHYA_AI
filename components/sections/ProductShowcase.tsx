'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

const screenshots = [
  {
    id: 'home-screen',
    title: 'Home Dashboard',
    description: 'Your personalized AI hub with quick access to all features',
    src: '/images/home_screen.png',
  },
  {
    id: 'ai-chat',
    title: 'AI Chat Interface',
    description: 'Natural, flowing conversations with your AI companion',
    src: '/images/ai_chat.png',
  },
  {
    id: 'voice-assistant',
    title: 'Voice Assistant',
    description: 'Speak naturally — AARADHYA AI understands your commands',
    src: '/images/voice_assistant.png',
  },
  {
    id: 'ocr-panel',
    title: 'OCR Scanner Panel',
    description: 'Instantly extract text from any image or document',
    src: '/images/ocr_panel.png',
  },
  {
    id: 'automation-dashboard',
    title: 'Automation Dashboard',
    description: 'Build and manage powerful automation workflows',
    src: '/images/automation_dashboard.png',
  },
]

export default function ProductShowcase() {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const constraintsRef = useRef(null)

  const prev = () => setActive(i => (i === 0 ? screenshots.length - 1 : i - 1))
  const next = () => setActive(i => (i === screenshots.length - 1 ? 0 : i + 1))

  return (
    <section id="showcase" className="py-28 overflow-hidden">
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
            Product Showcase
          </p>
          <h2 className="section-heading gradient-text mb-5">
            See AARADHYA AI<br />In Every Detail
          </h2>
          <p className="section-subheading max-w-xl mx-auto">
            Browse through the sleek, intuitive interface designed for maximum productivity.
          </p>
        </motion.div>

        {/* Main viewer */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="glass-card overflow-hidden rounded-2xl"
            >
              {/* Mock browser bar */}
              <div className="flex items-center gap-2 px-5 py-3 bg-white/5 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
                <div className="flex-1 mx-4 bg-white/10 rounded px-3 py-1 text-xs text-muted-text">
                  aaradhya-ai.app
                </div>
                <button
                  id={`fullscreen-btn-${screenshots[active].id}`}
                  onClick={() => setLightbox(active)}
                  className="text-muted-text hover:text-accent transition-colors"
                  aria-label="View fullscreen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Screenshot */}
              <div className="relative aspect-video bg-primary/50">
                <Image
                  src={screenshots[active].src}
                  alt={screenshots[active].title}
                  fill
                  className="object-cover"
                  onError={() => {}}
                />
              </div>

              {/* Caption */}
              <div className="px-6 py-5">
                <h3 className="font-bold text-lg text-white">{screenshots[active].title}</h3>
                <p className="text-muted-text text-sm mt-1">{screenshots[active].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <button
            id="showcase-prev-btn"
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-11 h-11 glass-card rounded-full flex items-center justify-center hover:border-accent/40 transition-all z-10"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            id="showcase-next-btn"
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-11 h-11 glass-card rounded-full flex items-center justify-center hover:border-accent/40 transition-all z-10"
            aria-label="Next screenshot"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex justify-center gap-3 mt-8" ref={constraintsRef}>
          {screenshots.map((s, i) => (
            <button
              key={s.id}
              id={`thumb-btn-${s.id}`}
              onClick={() => setActive(i)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 shrink-0 ${
                i === active ? 'border-accent shadow-glow' : 'border-white/10 opacity-50 hover:opacity-80'
              }`}
              aria-label={`View ${s.title}`}
            >
              <Image src={s.src} alt={s.title} fill className="object-cover" onError={() => {}} />
            </button>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-5">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active ? 'w-6 h-2 bg-accent' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="relative aspect-video">
                <Image
                  src={screenshots[lightbox].src}
                  alt={screenshots[lightbox].title}
                  fill
                  className="object-cover"
                  onError={() => {}}
                />
              </div>
              <button
                id="lightbox-close-btn"
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 glass-card rounded-full flex items-center justify-center hover:border-accent/40"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
