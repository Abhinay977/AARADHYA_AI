<<<<<<< HEAD
# AARADHYA AI — Official Website

A modern, premium, futuristic AI startup website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

### Step 1 — Install Node.js

Node.js is required to run this project. Download and install it from:

**https://nodejs.org/en/download** (choose the LTS version)

After installation, restart your terminal/PowerShell and verify:
```bash
node --version   # Should show v20 or higher
npm --version
```

### Step 2 — Copy Image Assets

Run the included setup script (Right-click → Run with PowerShell):
```
setup-images.ps1
```

Or manually copy your app screenshots into `public/images/` with these names:
- `home_screen.png`
- `ai_chat.png`
- `voice_assistant.png`
- `ocr_panel.png`
- `automation_dashboard.png`
- `founder_avatar.png`

And `og-image.png` into `public/`.

### Step 3 — Install Dependencies

```bash
npm install
```

### Step 4 — Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎬 Add Your YouTube Demo Video

In [`components/sections/DemoVideo.tsx`](components/sections/DemoVideo.tsx), replace:
```ts
const YOUTUBE_VIDEO_ID = 'dQw4w9WgXcQ'
```
with your actual YouTube video ID (the part after `?v=` in the URL).

---

## 👤 Update Founder Info

In [`components/sections/Founder.tsx`](components/sections/Founder.tsx), update the social links with your real URLs.

---

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

---

## 📂 Project Structure

```
├── app/
│   ├── layout.tsx        # SEO metadata, fonts, JSON-LD
│   ├── page.tsx          # Main page (all sections)
│   ├── globals.css       # Design system, glassmorphism
│   ├── sitemap.ts        # Auto sitemap
│   └── robots.ts         # robots.txt
├── components/
│   ├── LoadingScreen.tsx
│   └── sections/
│       ├── Navbar.tsx
│       ├── Hero.tsx           # Particle network + typing
│       ├── TrustBanner.tsx    # Marquee badges
│       ├── About.tsx
│       ├── Features.tsx       # 3D tilt cards
│       ├── ProductShowcase.tsx # Slider + lightbox
│       ├── DemoVideo.tsx      # YouTube embed
│       ├── WhyChoose.tsx      # Comparison table
│       ├── Testimonials.tsx   # Auto-carousel
│       ├── Founder.tsx
│       ├── Roadmap.tsx        # Timeline
│       ├── FAQ.tsx            # Accordion
│       ├── Contact.tsx        # Form
│       └── Footer.tsx
├── public/
│   ├── images/           # App screenshots (add yours here)
│   └── og-image.png      # Open Graph image
├── tailwind.config.js    # Custom design tokens
└── next.config.js
```

---

## ✨ Features

- **13 Sections** — Hero to Footer, all from the PRD
- **Glassmorphism** — Cards, navbar, forms
- **Framer Motion** — Loading screen, scroll reveals, 3D tilt, carousel
- **Canvas Particles** — Neural network hero background
- **Typing Animation** — Custom useEffect-based text rotation
- **Infinite Marquee** — CSS keyframe trust banner
- **Full SEO** — Metadata, OG, Twitter Cards, JSON-LD, sitemap, robots.txt
- **Fully Responsive** — Mobile, tablet, laptop, desktop
- **Dark Theme** — Navy (#0F172A) with cyan (#00E5FF) accents

---

© 2026 AARADHYA AI · Built by Abhinay Pradhan
=======
# Aaradhya_Ai
>>>>>>> 3e121294918bf1dbc16b899818f07aae6857f7ad
