'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    id: 'faq-what',
    q: 'What is AARADHYA AI?',
    a: 'AARADHYA AI is a next-generation AI assistant that combines conversational intelligence, voice interaction, OCR capabilities, productivity tools, and smart automation into one unified desktop application. It is designed to make advanced AI accessible to everyone.',
  },
  {
    id: 'faq-how',
    q: 'How does AARADHYA AI work?',
    a: 'AARADHYA AI uses advanced language models to understand your natural language inputs — whether typed or spoken. It processes your requests intelligently and provides responses, automates tasks, extracts text from images using OCR, and learns your preferences over time.',
  },
  {
    id: 'faq-free',
    q: 'Is AARADHYA AI free?',
    a: 'Yes! AARADHYA AI offers a free tier with all core features. Premium plans are available for users who need advanced automation, priority support, and enterprise-grade capabilities. No credit card required to get started.',
  },
  {
    id: 'faq-voice',
    q: 'Does it support voice commands?',
    a: 'Absolutely. AARADHYA AI has a built-in voice assistant that recognizes natural speech commands. You can start conversations, trigger automations, and control the app entirely hands-free using your microphone.',
  },
  {
    id: 'faq-platforms',
    q: 'What platforms are supported?',
    a: 'Currently, AARADHYA AI is available as a desktop application for Windows. macOS and Linux support are coming soon in Phase 2. A mobile app for iOS and Android is planned for Phase 3 of our roadmap.',
  },
  {
    id: 'faq-privacy',
    q: 'How is user privacy protected?',
    a: 'Privacy is a core pillar of AARADHYA AI. Your conversations are processed locally where possible, and we do not sell or share your data with third parties. All data is encrypted in transit and at rest. You can delete your data at any time from the settings panel.',
  },
]

function FAQItem({ faq, isOpen, onToggle }: {
  faq: typeof faqs[0]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div id={faq.id} className="glass-card overflow-hidden transition-all duration-300 hover:border-accent/30">
      <button
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-white text-base">{faq.q}</span>
        <div className="shrink-0 w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
          {isOpen ? (
            <Minus className="w-4 h-4 text-accent" />
          ) : (
            <Plus className="w-4 h-4 text-accent" />
          )}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6 text-muted-text leading-relaxed border-t border-white/5 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-what')

  return (
    <section id="faq" className="py-28 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">FAQ</p>
        <h2 className="section-heading gradient-text mb-5">
          Frequently Asked<br />Questions
        </h2>
        <p className="section-subheading max-w-xl mx-auto">
          Got questions? We have answers. If you don&apos;t find what you&apos;re looking for,
          reach out via the contact form below.
        </p>
      </motion.div>

      {/* Accordion */}
      <motion.div
        className="max-w-3xl mx-auto space-y-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {faqs.map(faq => (
          <FAQItem
            key={faq.id}
            faq={faq}
            isOpen={openId === faq.id}
            onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
          />
        ))}
      </motion.div>
    </section>
  )
}
