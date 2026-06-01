'use client'

import { motion } from 'framer-motion'
import { Monitor, Cpu, Smartphone, Building2, Globe } from 'lucide-react'

const phases = [
  {
    id: 'phase-1',
    phase: 'Phase 1',
    title: 'Desktop AI Assistant',
    description:
      'Launch of the core desktop application with AI chat, voice commands, and OCR capabilities.',
    icon: Monitor,
    status: 'completed',
    year: '2025',
  },
  {
    id: 'phase-2',
    phase: 'Phase 2',
    title: 'Advanced Automation',
    description:
      'Deep workflow automation, task scheduling, and integration with popular productivity tools.',
    icon: Cpu,
    status: 'active',
    year: '2026',
  },
  {
    id: 'phase-3',
    phase: 'Phase 3',
    title: 'Mobile Platform',
    description:
      'iOS and Android applications bringing the full AARADHYA AI experience to your pocket.',
    icon: Smartphone,
    status: 'upcoming',
    year: '2026 Q3',
  },
  {
    id: 'phase-4',
    phase: 'Phase 4',
    title: 'Enterprise Solutions',
    description:
      'Team collaboration features, admin dashboards, and enterprise-grade security and compliance.',
    icon: Building2,
    status: 'upcoming',
    year: '2027',
  },
  {
    id: 'phase-5',
    phase: 'Phase 5',
    title: 'Global Expansion',
    description:
      'Multi-language support, regional AI models, and global infrastructure rollout.',
    icon: Globe,
    status: 'upcoming',
    year: '2027+',
  },
]

const statusStyles = {
  completed: {
    dot: 'bg-accent border-accent shadow-glow',
    badge: 'bg-accent/20 text-accent border-accent/30',
    text: 'Completed',
  },
  active: {
    dot: 'bg-accent border-accent animate-pulse-glow',
    badge: 'bg-blue-500/20 text-blue-400 border-blue-400/30',
    text: 'In Progress',
  },
  upcoming: {
    dot: 'bg-transparent border-white/30',
    badge: 'bg-white/5 text-muted-text border-white/10',
    text: 'Upcoming',
  },
}

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-28 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">Roadmap</p>
        <h2 className="section-heading gradient-text mb-5">
          The Future of<br />AARADHYA AI
        </h2>
        <p className="section-subheading max-w-xl mx-auto">
          Our ambitious journey from a desktop AI companion to a global AI platform.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-2xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/60 via-accent/20 to-transparent" />

        <div className="space-y-10">
          {phases.map((phase, i) => {
            const Icon = phase.icon
            const style = statusStyles[phase.status as keyof typeof statusStyles]
            return (
              <motion.div
                key={phase.id}
                id={phase.id}
                className="relative pl-16"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-3.5 top-5 w-5 h-5 rounded-full border-2 ${style.dot} -translate-x-1/2 z-10`}
                />

                {/* Card */}
                <div className="glass-card p-6 hover:border-accent/30 transition-all duration-300 group">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-0.5">
                          {phase.phase} · {phase.year}
                        </p>
                        <h3 className="font-bold text-white text-lg">{phase.title}</h3>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full border ${style.badge} shrink-0`}
                    >
                      {style.text}
                    </span>
                  </div>
                  <p className="text-muted-text text-sm leading-relaxed mt-4">{phase.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
