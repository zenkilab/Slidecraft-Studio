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

const pages: Page[] = ['home', 'portfolio', 'pricing', 'services', 'contact', 'how-it-works']

// Hash routing: back/forward, direct links and refresh work on any static host (GitHub Pages, Cloudflare Pages).
const fromHash = (): Page => {
  const h = window.location.hash.replace(/^#\/?/, '') as Page
  return pages.includes(h) ? h : 'home'
}

export default function App() {
  const [page, setPage] = useState<Page>(fromHash)

  useEffect(() => {
    const onHash = () => setPage(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page])

  const nav = (p: Page) => {
    window.location.hash = p === 'home' ? '' : '/' + p
    setPage(p)
  }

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
