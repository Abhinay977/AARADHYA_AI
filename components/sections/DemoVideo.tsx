'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

// TODO: Replace with your actual YouTube video ID
const YOUTUBE_VIDEO_ID = 'dQw4w9WgXcQ'

export default function DemoVideo() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="demo" className="py-28 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">Demo</p>
        <h2 className="section-heading gradient-text mb-5">
          See AARADHYA AI<br />In Action
        </h2>
        <p className="section-subheading max-w-xl mx-auto">
          Watch how AARADHYA AI handles real-world tasks — voice commands, AI conversations,
          OCR demonstrations, and more.
        </p>
      </motion.div>

      {/* Video container */}
      <motion.div
        className="relative max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Glow decoration */}
        <div className="absolute -inset-4 bg-accent/10 rounded-3xl blur-2xl pointer-events-none" />

        {/* Video card */}
        <div className="glass-card overflow-hidden rounded-2xl relative">
          {/* Decorative corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-accent/50 rounded-tl-2xl z-10 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-accent/50 rounded-br-2xl z-10 pointer-events-none" />

          {/* Browser top bar */}
          <div className="flex items-center gap-2 px-5 py-3 bg-white/5 border-b border-white/10">
            <div className="w-3 h-3 rounded-full bg-red-400/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
            <div className="w-3 h-3 rounded-full bg-green-400/60" />
            <span className="text-muted-text text-xs ml-3 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              AARADHYA AI — Live Demo
            </span>
          </div>

          {/* Video area */}
          <div className="relative aspect-video bg-primary">
            {playing ? (
              <iframe
                id="demo-video-iframe"
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                title="AARADHYA AI Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary to-secondary">
                {/* Neural pattern bg */}
                <div className="absolute inset-0 grid-bg opacity-30" />

                {/* Play button */}
                <motion.button
                  id="demo-play-btn"
                  onClick={() => setPlaying(true)}
                  className="relative z-10 w-24 h-24 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center group"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    boxShadow: [
                      '0 0 0 0 rgba(0,229,255,0.4)',
                      '0 0 0 30px rgba(0,229,255,0)',
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  aria-label="Play AARADHYA AI demo video"
                >
                  <Play className="w-10 h-10 text-accent fill-accent ml-1" />
                </motion.button>

                <p className="relative z-10 text-white font-semibold mt-6 text-lg">
                  Watch the Full Demo
                </p>
                <p className="relative z-10 text-muted-text text-sm mt-1">
                  5 min · Product walkthrough
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Feature chips below video */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {['Product Walkthrough', 'Voice Commands', 'AI Conversations', 'OCR Demo', 'Automation'].map(
            chip => (
              <span
                key={chip}
                className="glass-card-accent px-4 py-1.5 rounded-full text-accent text-sm font-medium"
              >
                {chip}
              </span>
            )
          )}
        </div>
      </motion.div>
    </section>
  )
}
