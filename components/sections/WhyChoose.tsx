'use client'

import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

const rows = [
  { feature: 'Ease of Use', aaradhya: true, traditional: false },
  { feature: 'Voice Support', aaradhya: true, traditional: false },
  { feature: 'OCR Scanning', aaradhya: true, traditional: false },
  { feature: 'Automation', aaradhya: true, traditional: false },
  { feature: 'Privacy Focused', aaradhya: true, traditional: false },
  { feature: 'Learning Support', aaradhya: true, traditional: false },
]

export default function WhyChoose() {
  return (
    <section id="why" className="py-28 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">
          Why Choose Us
        </p>
        <h2 className="section-heading gradient-text mb-5">
          AARADHYA AI vs.<br />The Rest
        </h2>
        <p className="section-subheading max-w-xl mx-auto">
          See why AARADHYA AI stands apart from traditional AI assistants in every dimension that
          matters.
        </p>
      </motion.div>

      {/* Table */}
      <motion.div
        className="max-w-3xl mx-auto glass-card overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Table header */}
        <table className="compare-table w-full">
          <thead>
            <tr>
              <th className="text-left py-5 px-6 text-muted-text font-medium text-sm">Feature</th>
              <th className="py-5 px-6 text-center highlight-col">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-accent font-bold text-base">AARADHYA AI</span>
                  <span className="text-xs text-accent/60 font-normal">Your Choice</span>
                </div>
              </th>
              <th className="py-5 px-6 text-center text-muted-text font-medium text-sm">
                Traditional Assistants
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <motion.tr
                key={row.feature}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="hover:bg-white/5 transition-colors group"
              >
                <td className="py-4 px-6 text-white font-medium group-hover:text-accent transition-colors">
                  {row.feature}
                </td>
                <td className="py-4 px-6 text-center highlight-col">
                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                      <Check className="w-4 h-4 text-accent" strokeWidth={3} />
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 text-center">
                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <X className="w-4 h-4 text-muted-text" strokeWidth={2} />
                    </div>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <a
          id="why-cta-btn"
          href="#contact"
          onClick={e => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="btn-primary inline-flex"
        >
          Get Started For Free
        </a>
      </motion.div>
    </section>
  )
}
