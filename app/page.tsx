import LoadingScreen from '@/components/LoadingScreen'
import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import TrustBanner from '@/components/sections/TrustBanner'
import About from '@/components/sections/About'
import Features from '@/components/sections/Features'
import ProductShowcase from '@/components/sections/ProductShowcase'
import DemoVideo from '@/components/sections/DemoVideo'
import WhyChoose from '@/components/sections/WhyChoose'
import Testimonials from '@/components/sections/Testimonials'
import Founder from '@/components/sections/Founder'
import Roadmap from '@/components/sections/Roadmap'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <TrustBanner />
        <About />
        <Features />
        <ProductShowcase />
        <DemoVideo />
        <WhyChoose />
        <Testimonials />
        <Founder />
        <Roadmap />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
