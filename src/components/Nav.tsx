import { useState, useEffect } from 'react'
import type { Page } from '../App'

interface Props {
  currentPage: Page
  navigate: (p: Page) => void
}

const links: { label: string; page: Page }[] = [
  { label: 'Services', page: 'services' },
  { label: 'Portfolio', page: 'portfolio' },
  { label: 'How It Works', page: 'how-it-works' },
  { label: 'Pricing', page: 'pricing' },
]

export default function Nav({ currentPage, navigate }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md border-b border-[#e5e5e5]' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 bg-[#0a0a0a] rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold" style={{ fontFamily: 'DM Serif Display, serif' }}>S</span>
          </div>
          <span className="font-semibold text-[15px] tracking-tight">SlideCraft</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ label, page }) => (
            <li key={page}>
              <button
                onClick={() => navigate(page)}
                className={`text-[14px] transition-colors duration-200 ${
                  currentPage === page
                    ? 'text-[#0a0a0a] font-medium'
                    : 'text-[#737373] hover:text-[#0a0a0a]'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate('contact')}
            className="text-[14px] text-[#737373] hover:text-[#0a0a0a] transition-colors"
          >
            Sign in
          </button>
          <button
            onClick={() => navigate('contact')}
            className="px-4 py-2 bg-[#0a0a0a] text-white text-[14px] font-medium rounded-full hover:bg-[#2563eb] transition-colors duration-200"
          >
            Start a Project
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-1"
        >
          <span className={`block w-5 h-0.5 bg-[#0a0a0a] transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-[#0a0a0a] transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-[#0a0a0a] transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#e5e5e5] px-6 py-4 flex flex-col gap-4">
          {links.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => { navigate(page); setMobileOpen(false) }}
              className="text-left text-[15px] py-1"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => { navigate('contact'); setMobileOpen(false) }}
            className="mt-2 px-4 py-2.5 bg-[#0a0a0a] text-white text-[14px] font-medium rounded-full"
          >
            Start a Project
          </button>
        </div>
      )}
    </header>
  )
}
