'use client'

import { Brain, Mic, Lock, Zap, Eye, Bot } from 'lucide-react'

const badges = [
  { icon: Brain, label: 'AI Powered' },
  { icon: Mic, label: 'Voice Enabled' },
  { icon: Eye, label: 'OCR Ready' },
  { icon: Zap, label: 'Automation Support' },
  { icon: Lock, label: 'Privacy Focused' },
  { icon: Bot, label: 'Smart Assistant' },
  { icon: Brain, label: 'AI Powered' },
  { icon: Mic, label: 'Voice Enabled' },
  { icon: Eye, label: 'OCR Ready' },
  { icon: Zap, label: 'Automation Support' },
  { icon: Lock, label: 'Privacy Focused' },
  { icon: Bot, label: 'Smart Assistant' },
]

export default function TrustBanner() {
  return (
    <section className="py-10 overflow-hidden border-y border-white/10 bg-secondary/40">
      <div
        className="flex items-center gap-8 marquee-track"
        aria-label="Feature highlights"
      >
        {badges.map((badge, i) => {
          const Icon = badge.icon
          return (
            <div
              key={i}
              className="flex items-center gap-3 glass-card-accent px-5 py-3 rounded-full shrink-0 hover:scale-105 transition-transform cursor-default"
            >
              <Icon className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold text-white whitespace-nowrap">{badge.label}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
