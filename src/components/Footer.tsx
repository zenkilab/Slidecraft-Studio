import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
}

export default function Footer({ navigate }: Props) {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[#0a0a0a] text-xs font-bold" style={{ fontFamily: 'DM Serif Display, serif' }}>S</span>
              </div>
              <span className="font-semibold text-[15px]">SlideCraft</span>
            </div>
            <p className="text-[14px] text-white/50 leading-relaxed max-w-xs">
              Premium presentation design that turns complex ideas into compelling stories.
            </p>
            <div className="flex gap-3 mt-6">
              {['LinkedIn', 'Behance', 'Dribbble'].map(s => (
                <a
                  key={s}
                  href="#"
                  className="text-[12px] text-white/40 hover:text-white transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-widest text-white/30 mb-4">Services</h4>
            <ul className="space-y-3">
              {[
                'Presentation Design',
                'Pitch Deck Design',
                'Company Profile',
                'Sales Presentations',
                'Canva Design',
                'Presentation Redesign',
              ].map(s => (
                <li key={s}>
                  <button
                    onClick={() => navigate('services')}
                    className="text-[14px] text-white/60 hover:text-white transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-widest text-white/30 mb-4">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'Portfolio', page: 'portfolio' as Page },
                { label: 'Pricing', page: 'pricing' as Page },
                { label: 'How It Works', page: 'how-it-works' as Page },
                { label: 'Contact', page: 'contact' as Page },
              ].map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => navigate(page)}
                    className="text-[14px] text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-widest text-white/30 mb-4">Get in Touch</h4>
            <p className="text-[14px] text-white/60 leading-relaxed mb-4">
              Ready to create a presentation that wins?
            </p>
            <button
              onClick={() => navigate('contact')}
              className="px-5 py-2.5 bg-white text-[#0a0a0a] text-[14px] font-medium rounded-full hover:bg-[#2563eb] hover:text-white transition-colors duration-200"
            >
              Start Your Project
            </button>
            <p className="text-[13px] text-white/40 mt-4">hello@slidecraft.studio</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-4">
          <p className="text-[13px] text-white/30">© 2026 SlideCraft Studio. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <a key={l} href="#" className="text-[13px] text-white/30 hover:text-white/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
