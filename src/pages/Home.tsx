import { useState } from 'react'
import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
}

const portfolioItems = [
  {
    id: 1,
    title: 'Series A Pitch Deck',
    category: 'Pitch Deck',
    client: 'FinTech Startup',
    img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 2,
    title: 'Annual Report 2025',
    category: 'Business',
    client: 'Global Corp',
    img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 3,
    title: 'Product Launch Deck',
    category: 'Sales',
    client: 'SaaS Company',
    img: 'https://images.unsplash.com/photo-1758691736490-03d39c292d7a?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 4,
    title: 'Investor Relations',
    category: 'Investor',
    client: 'Listed Co.',
    img: 'https://images.unsplash.com/photo-1758691736764-2a88e313b1f2?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 5,
    title: 'Brand Strategy Deck',
    category: 'Marketing',
    client: 'Creative Agency',
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 6,
    title: 'Company Profile',
    category: 'Business',
    client: 'Enterprise Ltd.',
    img: 'https://images.unsplash.com/photo-1758691736508-a85d1f7d5a77?w=600&h=400&fit=crop&auto=format',
  },
]

const services = [
  {
    icon: '◈',
    title: 'Presentation Design',
    desc: 'End-to-end design for any presentation — from corporate reports to keynote-worthy decks.',
  },
  {
    icon: '◇',
    title: 'Pitch Deck Design',
    desc: 'Investor-ready pitch decks that communicate vision, traction, and opportunity with precision.',
  },
  {
    icon: '◉',
    title: 'Canva Design',
    desc: 'Beautiful, editable Canva presentations your team can update independently.',
  },
  {
    icon: '◎',
    title: 'Presentation Redesign',
    desc: 'Transform outdated slides into polished, modern presentations without starting from scratch.',
  },
  {
    icon: '◐',
    title: 'Company Profile',
    desc: 'Compelling company profiles that tell your story and build trust with clients and partners.',
  },
  {
    icon: '◑',
    title: 'Sales Presentations',
    desc: 'High-converting sales decks built around your buyer psychology and value proposition.',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, NovaTech',
    avatar: 'SC',
    quote: "SlideCraft transformed our pitch deck overnight. We raised $4M the following month. The quality is on another level — every slide tells a story.",
    stars: 5,
  },
  {
    name: 'Marcus Williams',
    role: 'VP Sales, Apex Corp',
    avatar: 'MW',
    quote: "Our win rate on enterprise deals jumped 40% after redesigning our sales deck. The team understood our value proposition better than we did.",
    stars: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Marketing, Luminary',
    avatar: 'PS',
    quote: "Fast, professional, and genuinely talented. The Canva version means our whole team can update slides without breaking the design. Worth every penny.",
    stars: 5,
  },
]

const faqs = [
  {
    q: 'How long does a presentation take?',
    a: 'Standard presentations (20–30 slides) are delivered within 3–5 business days. Rush delivery (48h) is available on Premium and Custom plans.',
  },
  {
    q: 'What files do I need to share?',
    a: 'Share your existing slides (PPT, PDF, or Google Slides), brand guidelines, and any content via our secure upload form. We take it from there.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Essential includes 2 rounds, Professional includes 4 rounds, and Premium/Custom include unlimited revisions until you\'re 100% satisfied.',
  },
  {
    q: 'Do you work with Canva?',
    a: 'Yes. We design natively in PowerPoint, Keynote, Google Slides, and Canva. Add-ons for fully editable Canva versions are available.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Absolutely. We sign NDAs for all projects before any files are shared. Confidentiality is standard practice for us.',
  },
  {
    q: 'Can you match our brand guidelines?',
    a: 'Yes — we work from your brand book, logo files, and color palette to produce on-brand slides every time.',
  },
]

export default function Home({ navigate }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        {/* Soft gradient blob */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] opacity-30 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 70% 30%, #dbeafe 0%, transparent 65%)',
          }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#f0f4ff] rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
              <span className="text-[13px] text-[#2563eb] font-medium">Trusted by 200+ companies worldwide</span>
            </div>
            <h1
              className="text-5xl md:text-7xl text-[#0a0a0a] leading-[1.05] mb-8"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              Presentations that
              <br />
              <em className="not-italic text-[#2563eb]">win the room.</em>
            </h1>
            <p className="text-[18px] md:text-[20px] text-[#737373] leading-relaxed max-w-2xl mb-10">
              We design pitch decks, company profiles, and sales presentations that communicate clearly,
              look stunning, and move your audience to act.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('contact')}
                className="px-7 py-3.5 bg-[#0a0a0a] text-white text-[15px] font-medium rounded-full hover:bg-[#2563eb] transition-colors duration-200"
              >
                Start a Project
              </button>
              <button
                onClick={() => navigate('portfolio')}
                className="px-7 py-3.5 border border-[#e5e5e5] text-[#0a0a0a] text-[15px] font-medium rounded-full hover:border-[#0a0a0a] transition-colors duration-200"
              >
                View Portfolio →
              </button>
            </div>
          </div>

          {/* Hero stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 pt-16 border-t border-[#e5e5e5] max-w-lg">
            {[
              { value: '200+', label: 'Projects Delivered' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '48h', label: 'Rush Delivery' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div
                  className="text-3xl font-bold text-[#0a0a0a]"
                  style={{ fontFamily: 'DM Serif Display, serif' }}
                >
                  {value}
                </div>
                <div className="text-[13px] text-[#737373] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 border-y border-[#e5e5e5] bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[12px] text-[#737373] uppercase tracking-widest mb-8 text-center">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
            {['Accenture', 'McKinsey', 'Deloitte', 'KPMG', 'PwC', 'Bain & Co.', 'BCG', 'EY'].map(name => (
              <span
                key={name}
                className="text-[15px] font-semibold text-[#c0c0c0] tracking-tight hover:text-[#737373] transition-colors cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">What We Do</p>
              <h2
                className="text-4xl md:text-5xl text-[#0a0a0a]"
                style={{ fontFamily: 'DM Serif Display, serif' }}
              >
                Every format,
                <br />
                every industry.
              </h2>
            </div>
            <button
              onClick={() => navigate('services')}
              className="text-[14px] text-[#737373] hover:text-[#0a0a0a] transition-colors self-start md:self-auto"
            >
              All services →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="p-7 border border-[#e5e5e5] rounded-2xl hover:border-[#2563eb] hover:shadow-sm transition-all duration-200 group cursor-pointer"
                onClick={() => navigate('services')}
              >
                <div className="text-2xl mb-4 text-[#2563eb]">{icon}</div>
                <h3 className="text-[17px] font-semibold mb-2 group-hover:text-[#2563eb] transition-colors">
                  {title}
                </h3>
                <p className="text-[14px] text-[#737373] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 px-6 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Our Work</p>
              <h2
                className="text-4xl md:text-5xl text-[#0a0a0a]"
                style={{ fontFamily: 'DM Serif Display, serif' }}
              >
                Recent projects.
              </h2>
            </div>
            <button
              onClick={() => navigate('portfolio')}
              className="text-[14px] text-[#737373] hover:text-[#0a0a0a] transition-colors self-start md:self-auto"
            >
              Full portfolio →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolioItems.map(item => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-[#e5e5e5] cursor-pointer"
                onClick={() => navigate('portfolio')}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-[12px] text-white/60 mb-1">{item.category} · {item.client}</p>
                  <h3 className="text-[16px] font-semibold text-white">{item.title}</h3>
                </div>
                <div className="absolute top-4 right-4 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[11px] font-medium text-[#0a0a0a]">
                  {item.category}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">How It Works</p>
            <h2
              className="text-4xl md:text-5xl text-[#0a0a0a]"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              From brief to
              <em className="not-italic text-[#2563eb]"> brilliant</em>.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Choose Package', desc: 'Select the plan that fits your project scope and timeline.' },
              { step: '02', title: 'Upload & Brief', desc: 'Share your files, brand assets, and goals through our secure portal.' },
              { step: '03', title: 'We Design', desc: 'Our team crafts every slide with strategy, story, and stunning visuals.' },
              { step: '04', title: 'Review & Launch', desc: 'Refine with unlimited feedback rounds until you\'re ready to present.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="text-[13px] font-mono text-[#2563eb] mb-4">{step}</div>
                <h3
                  className="text-[22px] text-[#0a0a0a] mb-3"
                  style={{ fontFamily: 'DM Serif Display, serif' }}
                >
                  {title}
                </h3>
                <p className="text-[14px] text-[#737373] leading-relaxed">{desc}</p>
                <div className="absolute top-1.5 right-0 hidden md:block w-full h-px bg-[#e5e5e5] -z-10" />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => navigate('how-it-works')}
              className="text-[14px] text-[#737373] hover:text-[#0a0a0a] transition-colors"
            >
              See the full process →
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Pricing</p>
              <h2
                className="text-4xl md:text-5xl text-white"
                style={{ fontFamily: 'DM Serif Display, serif' }}
              >
                Transparent pricing.
                <br />
                No surprises.
              </h2>
            </div>
            <button
              onClick={() => navigate('pricing')}
              className="text-[14px] text-white/50 hover:text-white transition-colors self-start md:self-auto"
            >
              Compare all plans →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: 'Essential',
                price: '$299',
                desc: 'For simple, clean presentations.',
                features: ['Up to 15 slides', '2 revision rounds', '5-day delivery', 'PPT / Google Slides'],
                accent: false,
              },
              {
                name: 'Professional',
                price: '$699',
                desc: 'Our most popular plan.',
                features: ['Up to 30 slides', '4 revision rounds', '3-day delivery', 'PPT + Canva editable', 'Brand alignment'],
                accent: true,
              },
              {
                name: 'Premium',
                price: '$1,499',
                desc: 'For high-stakes presentations.',
                features: ['Unlimited slides', 'Unlimited revisions', '48h rush available', 'All formats included', 'Dedicated designer', 'NDA included'],
                accent: false,
              },
            ].map(({ name, price, desc, features, accent }) => (
              <div
                key={name}
                className={`p-7 rounded-2xl ${
                  accent
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-white/5 border border-white/10 text-white'
                }`}
              >
                <div className="text-[13px] font-medium opacity-60 mb-1">{name}</div>
                <div
                  className="text-4xl font-bold mb-1"
                  style={{ fontFamily: 'DM Serif Display, serif' }}
                >
                  {price}
                </div>
                <p className="text-[13px] opacity-60 mb-6">{desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-[14px]">
                      <span className={`text-[10px] ${accent ? 'text-white/60' : 'text-[#2563eb]'}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate('contact')}
                  className={`w-full py-2.5 rounded-full text-[14px] font-medium transition-colors ${
                    accent
                      ? 'bg-white text-[#2563eb] hover:bg-blue-50'
                      : 'border border-white/20 text-white hover:bg-white/10'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Testimonials</p>
            <h2
              className="text-4xl md:text-5xl text-[#0a0a0a]"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              Results that speak.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, avatar, quote, stars }) => (
              <div key={name} className="p-7 border border-[#e5e5e5] rounded-2xl">
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: stars }).map((_, i) => (
                    <span key={i} className="text-[#f59e0b] text-sm">★</span>
                  ))}
                </div>
                <p className="text-[15px] text-[#0a0a0a] leading-relaxed mb-6">"{quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#2563eb] flex items-center justify-center text-white text-[12px] font-semibold">
                    {avatar}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold">{name}</div>
                    <div className="text-[12px] text-[#737373]">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">FAQ</p>
            <h2
              className="text-4xl md:text-5xl text-[#0a0a0a]"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              Common questions.
            </h2>
          </div>
          <div className="divide-y divide-[#e5e5e5]">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="py-5">
                <button
                  className="w-full flex items-center justify-between gap-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-[16px] font-medium text-[#0a0a0a]">{q}</span>
                  <span
                    className="text-[#737373] text-xl transition-transform duration-200 shrink-0"
                    style={{ transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    +
                  </span>
                </button>
                {openFaq === i && (
                  <p className="text-[14px] text-[#737373] leading-relaxed mt-3 pr-8">{a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#2563eb] p-12 md:p-16 text-center">
            <div
              className="absolute top-0 left-0 right-0 bottom-0 opacity-20"
              style={{
                background: 'radial-gradient(circle at 80% 50%, #93c5fd 0%, transparent 60%)',
              }}
            />
            <h2
              className="relative text-4xl md:text-6xl text-white mb-4"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              Ready to wow your audience?
            </h2>
            <p className="relative text-[17px] text-white/70 mb-8 max-w-xl mx-auto">
              Join 200+ companies that trust SlideCraft for their most important presentations.
            </p>
            <div className="relative flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => navigate('contact')}
                className="px-8 py-3.5 bg-white text-[#2563eb] text-[15px] font-semibold rounded-full hover:bg-blue-50 transition-colors"
              >
                Start Your Project
              </button>
              <button
                onClick={() => navigate('pricing')}
                className="px-8 py-3.5 border border-white/30 text-white text-[15px] font-medium rounded-full hover:bg-white/10 transition-colors"
              >
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
