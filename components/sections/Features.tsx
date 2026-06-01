'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { MessageSquare, Mic, Eye, CheckSquare, BookOpen, Zap } from 'lucide-react'
import { useRef } from 'react'

const features = [
  {
    id: 'ai-chat',
    icon: MessageSquare,
    title: 'AI Chat',
    description:
      'Engage in human-like conversations powered by advanced language models. Ask anything, get intelligent answers instantly.',
    color: 'from-cyan-500/20 to-blue-500/10',
  },
  {
    id: 'voice-assistant',
    icon: Mic,
    title: 'Voice Assistant',
    description:
      'Speak naturally and AARADHYA AI listens, understands, and responds. Hands-free productivity at its finest.',
    color: 'from-purple-500/20 to-cyan-500/10',
  },
  {
    id: 'ocr-scanner',
    icon: Eye,
    title: 'OCR Scanner',
    description:
      'Extract text from images, screenshots, and scanned documents instantly with high-accuracy optical recognition.',
    color: 'from-green-500/20 to-cyan-500/10',
  },
  {
    id: 'productivity-assistant',
    icon: CheckSquare,
    title: 'Productivity Assistant',
    description:
      'Manage tasks, set reminders, organize workflows, and stay on top of your daily goals effortlessly.',
    color: 'from-orange-500/20 to-cyan-500/10',
  },
  {
    id: 'learning-companion',
    icon: BookOpen,
    title: 'Learning Companion',
    description:
      'Get explanations, summaries, and educational support across subjects. Your personal tutor, available 24/7.',
    color: 'from-pink-500/20 to-cyan-500/10',
  },
  {
    id: 'smart-automation',
    icon: Zap,
    title: 'Smart Automation',
    description:
      'Automate repetitive digital tasks and workflows. Save hours every week with intelligent task automation.',
    color: 'from-yellow-500/20 to-cyan-500/10',
  },
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-80, 80], [8, -8])
  const rotateY = useTransform(x, [-80, 80], [-8, 8])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }
  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Icon = feature.icon

  return (
    <motion.div
      ref={cardRef}
      id={`feature-card-${feature.id}`}
      className="glass-card feature-card p-7 cursor-default"
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Gradient background glow */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity`} />

      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
        <Icon className="w-7 h-7 text-accent" />
      </div>

      {/* Text */}
      <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
      <p className="text-muted-text leading-relaxed text-sm">{feature.description}</p>

      {/* Hover accent line */}
      <div className="mt-5 h-0.5 w-0 bg-gradient-to-r from-accent to-transparent group-hover:w-full transition-all duration-500 rounded-full" />
    </motion.div>
  )
}

export default function Features() {
  return (
    <section id="features" className="py-28 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">Features</p>
        <h2 className="section-heading gradient-text mb-5">
          Everything You Need,<br />In One Place
        </h2>
        <p className="section-subheading max-w-2xl mx-auto">
          Six powerful capabilities unified into a seamless AI experience designed for modern life.
        </p>
      </motion.div>

      {/* Cards grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '1000px' }}>
        {features.map((f, i) => (
          <FeatureCard key={f.id} feature={f} index={i} />
        ))}
      </div>
    </section>
  )
}
