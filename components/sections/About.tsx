'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Mic, Zap, BookOpen, Eye, CheckCircle2 } from 'lucide-react'

const features = [
  { icon: MessageSquare, label: 'Natural Language Conversations' },
  { icon: Mic, label: 'Voice Assistant' },
  { icon: Zap, label: 'Productivity Tools' },
  { icon: CheckCircle2, label: 'Smart Automation' },
  { icon: Eye, label: 'OCR Processing' },
  { icon: BookOpen, label: 'Learning Assistance' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function About() {
  return (
    <section id="about" className="py-28 max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">
            About AARADHYA AI
          </p>
          <h2 className="section-heading gradient-text mb-6">
            What is<br />AARADHYA AI?
          </h2>
          <p className="section-subheading mb-8">
            AARADHYA AI is a next-generation AI assistant that combines conversational
            intelligence, voice interaction, productivity tools, OCR capabilities, and automation
            into one unified experience.
          </p>
          <p className="text-muted-text leading-relaxed">
            Built with a focus on accessibility and practicality, AARADHYA AI brings the power of
            advanced AI to everyday users — students, developers, and professionals alike — without
            requiring technical expertise.
          </p>
        </motion.div>

        {/* Right: Feature grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4"
        >
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.label}
                variants={item}
                className="glass-card feature-card p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">{f.label}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
