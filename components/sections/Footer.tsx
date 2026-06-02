'use client'

import Image from 'next/image'
import { Github, Mail, Instagram } from 'lucide-react'

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#demo' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Policy', href: '#' },
]

const socials = [
  { icon: Instagram, href: 'https://www.instagram.com/abhinaypradhanz?igsh=MWpnN3g3MzRnMGxxdw==', label: 'Instagram' },
  { icon: Github, href: 'https://github.com/Abhinay977/', label: 'GitHub' },
  { icon: Mail, href: 'mailto:abhinaypradhanz977@gmail.com', label: 'Email' },
]

const scrollTo = (href: string) => {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/Aaradhya_Ai_Logo.png"
                alt="AARADHYA AI Logo"
                width={36}
                height={36}
                className="h-9 w-auto object-contain"
              />
              <span className="text-xl font-bold gradient-text tracking-wide">AARADHYA AI</span>
            </div>
            <p className="text-muted-text text-sm leading-relaxed max-w-xs">
              A smarter AI companion for everyday life — combining voice, OCR, chat, and automation
              into one powerful platform.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(s => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    id={`footer-${s.label.toLowerCase()}`}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 glass-card rounded-lg flex items-center justify-center text-muted-text hover:text-accent hover:border-accent/30 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-muted-text text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-text text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-widest">
                Contact
              </h4>
              <a
                href="mailto:abhinaypradhanz977@gmail.com"
                className="text-muted-text text-sm hover:text-accent transition-colors"
              >
                abhinaypradhanz977@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-text text-sm">
            © 2026 AARADHYA AI · All Rights Reserved
          </p>
          <p className="text-muted-text text-sm">
            Built with ❤️ by{' '}
            <a
              href="https://www.instagram.com/abhinaypradhanz?igsh=MWpnN3g3MzRnMGxxdw=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Abhinay Pradhan
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
