import type { Metadata } from 'next'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import Tiers from '../components/Tiers'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'
import Contact from '../components/Contact'

export const metadata: Metadata = {
  title: 'Pottwal Solutions',
  description: 'Pottwal Solutions: Tailored Web Solutions for Your Business',
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Tiers />
      <Testimonials /> 
      <Contact />
      <Footer />
    </>
  )
}

