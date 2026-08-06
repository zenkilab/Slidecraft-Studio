import { useState } from 'react'
import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
}

const plans = [
  {
    name: 'Essential',
    monthly: 299,
    desc: 'Perfect for simple, clean slide updates.',
    features: [
      'Up to 15 slides',
      '2 revision rounds',
      '5-day delivery',
      'PowerPoint & Google Slides',
      'Basic brand alignment',
    ],
    notIncluded: ['Canva editable version', 'Rush delivery', 'Dedicated designer', 'NDA included'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Professional',
    monthly: 699,
    desc: 'Our most popular plan for growing businesses.',
    features: [
      'Up to 30 slides',
      '4 revision rounds',
      '3-day delivery',
      'PPT + Canva editable',
      'Full brand alignment',
      'Infographic creation',
      'Data visualization',
    ],
    notIncluded: ['Rush delivery (48h)', 'Dedicated designer'],
    cta: 'Start Project',
    highlighted: true,
  },
  {
    name: 'Premium',
    monthly: 1499,
    desc: 'For high-stakes presentations that must perform.',
    features: [
      'Unlimited slides',
      'Unlimited revisions',
      '48h rush available',
      'All formats included',
      'Dedicated designer',
      'Strategy consultation',
      'NDA included',
      'Priority support',
    ],
    notIncluded: [],
    cta: 'Start Project',
    highlighted: false,
  },
  {
    name: 'Custom',
    monthly: null,
    desc: 'Enterprise teams & ongoing partnerships.',
    features: [
      'Custom slide volume',
      'Dedicated team',
      'Monthly retainer',
      'White-label option',
      'Custom SLA',
      'Onboarding call',
      'Account manager',
    ],
    notIncluded: [],
    cta: 'Book a Call',
    highlighted: false,
  },
]

const addOns = [
  { name: 'Canva Editable Version', price: '$99' },
  { name: 'Rush Delivery (48h)', price: '$149' },
  { name: 'Extra Revision Round', price: '$79' },
  { name: 'Infographic Slides (per slide)', price: '$49' },
  { name: 'Presentation Coaching (1h)', price: '$199' },
  { name: 'Speaker Notes', price: '$59' },
]

export default function PricingPage({ navigate }: Props) {
  const [billing, setBilling] = useState<'project' | 'retainer'>('project')

  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="pt-8 mb-14 text-center">
          <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Pricing</p>
          <h1
            className="text-5xl md:text-6xl text-[#0a0a0a] mb-4"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            Transparent pricing.
          </h1>
          <p className="text-[17px] text-[#737373] max-w-xl mx-auto mb-8">
            No hidden fees, no surprises. Pay per project or save with a monthly retainer.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#f5f5f5] rounded-full">
            <button
              onClick={() => setBilling('project')}
              className={`px-5 py-2 rounded-full text-[14px] font-medium transition-all ${
                billing === 'project' ? 'bg-white text-[#0a0a0a] shadow-sm' : 'text-[#737373]'
              }`}
            >
              Per Project
            </button>
            <button
              onClick={() => setBilling('retainer')}
              className={`px-5 py-2 rounded-full text-[14px] font-medium transition-all ${
                billing === 'retainer' ? 'bg-white text-[#0a0a0a] shadow-sm' : 'text-[#737373]'
              }`}
            >
              Monthly Retainer
              <span className="ml-2 px-1.5 py-0.5 bg-[#2563eb] text-white text-[10px] rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {plans.map(({ name, monthly, desc, features, notIncluded, cta, highlighted }) => (
            <div
              key={name}
              className={`relative p-7 rounded-2xl flex flex-col ${
                highlighted
                  ? 'bg-[#2563eb] text-white ring-2 ring-[#2563eb]'
                  : 'border border-[#e5e5e5] bg-white'
              }`}
            >
              {highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#0a0a0a] text-white text-[11px] font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <div>
                <div className={`text-[13px] font-medium mb-1 ${highlighted ? 'text-white/70' : 'text-[#737373]'}`}>
                  {name}
                </div>
                <div className="mb-1">
                  {monthly ? (
                    <span
                      className="text-4xl font-bold"
                      style={{ fontFamily: 'DM Serif Display, serif' }}
                    >
                      ${billing === 'retainer' ? Math.round(monthly * 0.8) : monthly}
                    </span>
                  ) : (
                    <span
                      className="text-4xl font-bold"
                      style={{ fontFamily: 'DM Serif Display, serif' }}
                    >
                      Custom
                    </span>
                  )}
                  {monthly && (
                    <span className={`text-[14px] ml-1 ${highlighted ? 'text-white/60' : 'text-[#737373]'}`}>
                      /project
                    </span>
                  )}
                </div>
                <p className={`text-[13px] mb-6 ${highlighted ? 'text-white/70' : 'text-[#737373]'}`}>{desc}</p>

                <ul className="space-y-2.5 mb-6">
                  {features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-[14px]">
                      <span className={`mt-0.5 text-[11px] shrink-0 ${highlighted ? 'text-white/60' : 'text-[#2563eb]'}`}>✓</span>
                      {f}
                    </li>
                  ))}
                  {notIncluded.map(f => (
                    <li key={f} className={`flex items-start gap-2 text-[14px] ${highlighted ? 'text-white/30' : 'text-[#c0c0c0]'}`}>
                      <span className="mt-0.5 text-[11px] shrink-0">–</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => navigate('contact')}
                className={`mt-auto w-full py-2.5 rounded-full text-[14px] font-medium transition-colors ${
                  highlighted
                    ? 'bg-white text-[#2563eb] hover:bg-blue-50'
                    : 'bg-[#0a0a0a] text-white hover:bg-[#2563eb]'
                }`}
              >
                {cta}
              </button>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="mb-16">
          <h2
            className="text-3xl text-[#0a0a0a] mb-8"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            Add-ons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {addOns.map(({ name, price }) => (
              <div key={name} className="flex items-center justify-between p-5 border border-[#e5e5e5] rounded-xl">
                <span className="text-[15px] font-medium">{name}</span>
                <span className="text-[15px] font-semibold text-[#2563eb]">{price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ row */}
        <div className="p-10 bg-[#fafafa] rounded-3xl border border-[#e5e5e5] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-2xl text-[#0a0a0a] mb-2"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              Not sure which plan fits?
            </h3>
            <p className="text-[15px] text-[#737373]">
              Book a free 15-minute discovery call and we'll recommend the right package.
            </p>
          </div>
          <button
            onClick={() => navigate('contact')}
            className="shrink-0 px-6 py-3 bg-[#0a0a0a] text-white text-[14px] font-medium rounded-full hover:bg-[#2563eb] transition-colors"
          >
            Book a Free Call
          </button>
        </div>
      </div>
    </div>
  )
}
