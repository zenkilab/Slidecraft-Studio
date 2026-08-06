import { useState, useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import PricingPage from './pages/Pricing'
import ServicesPage from './pages/Services'
import ContactPage from './pages/Contact'
import HowItWorksPage from './pages/HowItWorks'

export type Page = 'home' | 'portfolio' | 'pricing' | 'services' | 'contact' | 'how-it-works'

export default function App() {
  const [page, setPage] = useState<Page>('home')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page])

  const nav = (p: Page) => setPage(p)

  return (
    <div className="min-h-screen bg-white text-[#0a0a0a]">
      <Nav currentPage={page} navigate={nav} />
      <main>
        {page === 'home' && <Home navigate={nav} />}
        {page === 'portfolio' && <Portfolio />}
        {page === 'pricing' && <PricingPage navigate={nav} />}
        {page === 'services' && <ServicesPage navigate={nav} />}
        {page === 'contact' && <ContactPage />}
        {page === 'how-it-works' && <HowItWorksPage navigate={nav} />}
      </main>
      <Footer navigate={nav} />
    </div>
  )
}
