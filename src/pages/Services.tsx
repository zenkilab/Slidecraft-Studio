import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
}

const services = [
  {
    id: 'presentation-design',
    title: 'Presentation Design',
    keyword: 'Presentation Design Services',
    hero: 'https://images.unsplash.com/photo-1758691736490-03d39c292d7a?w=800&h=500&fit=crop&auto=format',
    desc: 'End-to-end presentation design for any format and any audience. From corporate town halls to board-level updates, we craft slides that look polished and communicate clearly.',
    includes: [
      'Custom slide templates',
      'Data visualization & infographics',
      'Icon and illustration creation',
      'Brand-consistent design system',
      'Speaker notes',
      'PPT, Keynote & Google Slides output',
    ],
    ideal: ['Corporate teams', 'Executives', 'Conference speakers'],
  },
  {
    id: 'pitch-deck',
    title: 'Pitch Deck Design',
    keyword: 'Pitch Deck Design Services',
    hero: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=500&fit=crop&auto=format',
    desc: 'Investor-ready pitch decks built on proven storytelling frameworks. We cover problem, solution, market, traction, team, and ask — all in visuals that command the room.',
    includes: [
      'Narrative arc & story structure',
      'Market size visualization',
      'Traction & metrics slides',
      'Financial projections layout',
      'Executive team section',
      'NDA available on request',
    ],
    ideal: ['Founders', 'Startups', 'VC-backed companies'],
  },
  {
    id: 'canva',
    title: 'Canva Presentation Design',
    keyword: 'Canva Presentation Designer',
    hero: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=500&fit=crop&auto=format',
    desc: 'Beautiful, fully editable Canva presentations your whole team can update independently — without breaking the design. Perfect for non-technical teams who own their content.',
    includes: [
      'Custom Canva template design',
      'Brand kit setup',
      'Editable text, colors & images',
      'Canva Pro or Free compatible',
      'Team sharing ready',
      'Training walkthrough',
    ],
    ideal: ['Marketing teams', 'Sales reps', 'Non-designers'],
  },
  {
    id: 'redesign',
    title: 'Presentation Redesign',
    keyword: 'Presentation Redesign Services',
    hero: 'https://images.unsplash.com/photo-1758691736764-2a88e313b1f2?w=800&h=500&fit=crop&auto=format',
    desc: "You have great content — it just doesn't look great yet. We take your existing slides and transform them into a polished, modern presentation without losing your message.",
    includes: [
      'Slide-by-slide redesign',
      'Layout and hierarchy fix',
      'Custom iconography',
      'Color palette modernization',
      'Typography overhaul',
      'Content editing suggestions',
    ],
    ideal: ['Teams with existing decks', 'Legacy presentations', 'Urgent rebrand needs'],
  },
  {
    id: 'company-profile',
    title: 'Company Profile Design',
    keyword: 'Company Profile Design Services',
    hero: 'https://images.unsplash.com/photo-1758691736508-a85d1f7d5a77?w=800&h=500&fit=crop&auto=format',
    desc: 'Compelling company profiles that build trust and tell your story. We design profiles for new business pitches, RFP submissions, and corporate introductions.',
    includes: [
      'About us & mission section',
      'Services & capabilities pages',
      'Portfolio showcase',
      'Team profiles',
      'Client logos & testimonials',
      'PDF & PPT output',
    ],
    ideal: ['Consultancies', 'Agencies', 'Professional services'],
  },
  {
    id: 'sales',
    title: 'Sales Presentation Design',
    keyword: 'Sales Presentation Design Services',
    hero: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=500&fit=crop&auto=format',
    desc: 'High-converting sales decks built around your buyer psychology. We design presentations that move prospects through discovery → demo → close with clarity and confidence.',
    includes: [
      'Problem-solution narrative',
      'Social proof & case studies',
      'Competitive differentiation',
      'ROI and value visualization',
      'Call-to-action slides',
      'Customizable per prospect',
    ],
    ideal: ['B2B sales teams', 'Account executives', 'Revenue leaders'],
  },
]

export default function ServicesPage({ navigate }: Props) {
  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="pt-8 mb-20">
          <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Services</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1
              className="text-5xl md:text-6xl text-[#0a0a0a]"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              What we design.
            </h1>
            <p className="text-[16px] text-[#737373] max-w-md">
              From a single slide refresh to a complete presentation system — we handle every format.
            </p>
          </div>
        </div>

        {/* Services */}
        <div className="space-y-20">
          {services.map((svc, i) => (
            <div
              key={svc.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className={i % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                <img
                  src={svc.hero}
                  alt={svc.title}
                  className="w-full h-72 object-cover rounded-2xl bg-[#e5e5e5]"
                />
              </div>
              <div className={i % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                <div className="text-[12px] font-mono text-[#2563eb] mb-3 uppercase tracking-widest">
                  Target: {svc.keyword}
                </div>
                <h2
                  className="text-3xl md:text-4xl text-[#0a0a0a] mb-4"
                  style={{ fontFamily: 'DM Serif Display, serif' }}
                >
                  {svc.title}
                </h2>
                <p className="text-[15px] text-[#737373] leading-relaxed mb-6">{svc.desc}</p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {svc.includes.map(f => (
                    <div key={f} className="flex items-start gap-2 text-[13px]">
                      <span className="text-[#2563eb] mt-0.5 text-[10px] shrink-0">✓</span>
                      {f}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {svc.ideal.map(t => (
                    <span key={t} className="px-3 py-1 bg-[#f0f4ff] text-[#2563eb] text-[12px] rounded-full font-medium">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => navigate('contact')}
                  className="px-6 py-2.5 bg-[#0a0a0a] text-white text-[14px] font-medium rounded-full hover:bg-[#2563eb] transition-colors"
                >
                  Start {svc.title} →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 p-10 md:p-14 bg-[#0a0a0a] rounded-3xl text-center">
          <h2
            className="text-4xl text-white mb-3"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            Not sure which service you need?
          </h2>
          <p className="text-[16px] text-white/60 mb-8">Book a free 15-minute call and we'll figure it out together.</p>
          <button
            onClick={() => navigate('contact')}
            className="px-8 py-3.5 bg-white text-[#0a0a0a] text-[15px] font-semibold rounded-full hover:bg-[#2563eb] hover:text-white transition-colors"
          >
            Book a Free Call
          </button>
        </div>
      </div>
    </div>
  )
}
