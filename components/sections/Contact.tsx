'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Instagram, Mail, Github } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate form submission — replace with real API call
    await new Promise(r => setTimeout(r, 1200))
    setSent(true)
    setLoading(false)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-28 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">Contact</p>
        <h2 className="section-heading gradient-text mb-5">
          Get In Touch
        </h2>
        <p className="section-subheading max-w-xl mx-auto">
          Have a question, idea, or partnership proposal? We&apos;d love to hear from you.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {sent ? (
            <div className="glass-card p-10 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center mb-5">
                <Send className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-muted-text">
                Thank you for reaching out. We&apos;ll get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSent(false)}
                className="btn-secondary mt-6 text-sm"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-muted-text mb-2">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted-text/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-muted-text mb-2">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted-text/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-muted-text mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Tell us what's on your mind…"
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted-text/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all resize-none"
                />
              </div>
              <motion.button
                id="contact-submit-btn"
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center disabled:opacity-60"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary/40 border-t-primary rounded-full animate-spin" />
                    Sending…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </span>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* Info panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <div className="glass-card p-6">
            <h3 className="font-bold text-white text-lg mb-5">Connect Directly</h3>
            <div className="space-y-4">
              <a
                id="contact-email-link"
                href="mailto:abhinaypradhanz977@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-accent/10 border border-white/5 hover:border-accent/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-white text-sm group-hover:text-accent transition-colors">Email</p>
                  <p className="text-muted-text text-xs">abhinaypradhanz977@gmail.com</p>
                </div>
              </a>
              <a
                id="contact-instagram-link"
                href="https://www.instagram.com/abhinaypradhanz?igsh=MWpnN3g3MzRnMGxxdw=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-accent/10 border border-white/5 hover:border-accent/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <p className="font-medium text-white text-sm group-hover:text-accent transition-colors">Instagram</p>
                  <p className="text-muted-text text-xs">@abhinaypradhanz</p>
                </div>
              </a>
              <a
                id="contact-github-link"
                href="https://github.com/Abhinay977/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-accent/10 border border-white/5 hover:border-accent/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Github className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-white text-sm group-hover:text-accent transition-colors">GitHub</p>
                  <p className="text-muted-text text-xs">Abhinay977</p>
                </div>
              </a>
            </div>
          </div>

          {/* CTA to connect with founder */}
          <div className="glass-card-accent p-6 rounded-2xl text-center">
            <p className="text-accent font-semibold mb-2">Talk to the Founder</p>
            <p className="text-muted-text text-sm mb-4">
              Book a 15-minute call directly with Abhinay to discuss partnerships, feedback, or
              ideas.
            </p>
            <a
              id="founder-connect-btn"
              href="mailto:abhinaypradhanz977@gmail.com?subject=Let's Connect"
              className="btn-primary inline-flex text-sm py-2.5"
            >
              Connect With Founder
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
