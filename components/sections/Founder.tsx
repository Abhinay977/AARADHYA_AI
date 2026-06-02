'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Instagram, Github, Mail } from 'lucide-react'

const socials = [
  {
    id: 'founder-instagram',
    icon: Instagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/abhinaypradhanz?igsh=MWpnN3g3MzRnMGxxdw==',
    color: 'hover:text-pink-400',
  },
  {
    id: 'founder-github',
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/Abhinay977/',
    color: 'hover:text-white',
  },
  {
    id: 'founder-email',
    icon: Mail,
    label: 'Email',
    href: 'mailto:abhinaypradhanz977@gmail.com',
    color: 'hover:text-accent',
  },
]

export default function Founder() {
  return (
    <section id="founder" className="py-28 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-4">Founder</p>
        <h2 className="section-heading gradient-text mb-5">The Mind Behind<br />AARADHYA AI</h2>
      </motion.div>

      {/* Card */}
      <motion.div
        className="max-w-2xl mx-auto glass-card p-10 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />

        {/* Avatar */}
        <div className="relative w-36 h-36 mx-auto mb-6">
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-accent/30 shadow-glow">
            <Image
              src="/images/founder_avatar.png"
              alt="Abhinay Pradhan — Founder of AARADHYA AI"
              fill
              className="object-cover"
              onError={() => {}}
            />
          </div>
          {/* Online indicator */}
          <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-400 rounded-full border-2 border-primary" />
        </div>

        {/* Name & title */}
        <h3 className="text-2xl font-bold text-white mb-1">Abhinay Pradhan</h3>
        <p className="text-accent font-semibold text-sm mb-6 tracking-wide">Founder &amp; Developer</p>

        {/* Divider */}
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-6" />

        {/* Bio */}
        <p className="text-muted-text leading-relaxed mb-8 max-w-md mx-auto">
          A student entrepreneur building AI solutions that make advanced technology more
          accessible, practical, and affordable for everyday users. Passionate about democratizing
          AI and creating tools that genuinely improve lives.
        </p>

        {/* Social links */}
        <div className="flex justify-center gap-5">
          {socials.map(s => {
            const Icon = s.icon
            return (
              <motion.a
                key={s.id}
                id={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-11 h-11 glass-card rounded-xl flex items-center justify-center text-muted-text ${s.color} transition-all duration-200 hover:scale-110 hover:border-accent/40`}
                whileHover={{ y: -2 }}
                aria-label={s.label}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            )
          })}
        </div>

        {/* Quote */}
        <div className="mt-8 glass-card-accent p-5 rounded-xl">
          <p className="text-accent/80 italic text-sm">
            &ldquo;AI should empower everyone — not just those with technical backgrounds.&rdquo;
          </p>
        </div>
      </motion.div>
    </section>
  )
}
