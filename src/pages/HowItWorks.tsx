import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
}

const steps = [
  {
    n: '01',
    title: 'Choose Your Package',
    desc: 'Browse our pricing plans and select the one that matches your project scope. Not sure? Book a free call — we\'ll recommend the right fit.',
    detail: 'Essential (up to 15 slides), Professional (up to 30), Premium (unlimited), or Custom retainer.',
    img: 'https://images.unsplash.com/photo-1681949103006-70066fb25dfe?w=600&h=400&fit=crop&auto=format',
  },
  {
    n: '02',
    title: 'Upload Your Files',
    desc: 'Share your existing slides, brand guidelines, content, and any inspiration through our secure project portal — no email attachments needed.',
    detail: 'Accepts PPT, PPTX, PDF, Word, Google Slides link, Google Drive folder, or Dropbox link.',
    img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop&auto=format',
  },
  {
    n: '03',
    title: 'Book Your Kickoff Call',
    desc: 'A 20-minute call with your designer to align on goals, tone, and priorities. We ask the questions that reveal the real story you need to tell.',
    detail: 'Optional but recommended for Professional and Premium plans.',
    img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop&auto=format',
  },
  {
    n: '04',
    title: 'Pay Deposit',
    desc: 'A 50% deposit secures your project slot. The balance is due on final delivery. We accept all major cards and bank transfer.',
    detail: 'Stripe-secured. Invoices provided for all transactions.',
    img: 'https://images.unsplash.com/photo-1758691736490-03d39c292d7a?w=600&h=400&fit=crop&auto=format',
  },
  {
    n: '05',
    title: 'Design Phase',
    desc: 'Your dedicated designer gets to work. You\'ll receive a first draft within the agreed timeline — typically 3–5 business days for standard projects.',
    detail: 'You can track progress in our project dashboard and message your designer directly.',
    img: 'https://images.unsplash.com/photo-1758691736764-2a88e313b1f2?w=600&h=400&fit=crop&auto=format',
  },
  {
    n: '06',
    title: 'Review & Refine',
    desc: 'Give feedback directly on slides. We revise until you\'re completely satisfied — within your plan\'s revision rounds, or unlimited on Premium.',
    detail: 'Feedback via comments in the deck, Loom video, or written notes.',
    img: 'https://images.unsplash.com/photo-1758691736508-a85d1f7d5a77?w=600&h=400&fit=crop&auto=format',
  },
  {
    n: '07',
    title: 'Final Delivery',
    desc: 'Receive your final files in all agreed formats — PPT, PDF, Google Slides, Keynote, and/or Canva — fully organized and ready to present.',
    detail: 'Files delivered via secure download link. Source files available on Premium+.',
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop&auto=format',
  },
]

export default function HowItWorksPage({ navigate }: Props) {
  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="pt-8 mb-20 text-center">
          <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Process</p>
          <h1
            className="text-5xl md:text-6xl text-[#0a0a0a] mb-4"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            How it works.
          </h1>
          <p className="text-[17px] text-[#737373] max-w-xl mx-auto">
            From Google Search to a stunning presentation — here's exactly what happens when you work with us.
          </p>
        </div>

        {/* Funnel path */}
        <div className="hidden md:flex items-center justify-center gap-2 mb-16 flex-wrap">
          {['Google Search', 'Portfolio', 'Pricing', 'Book a Call', 'Upload Project', 'Pay Deposit', 'Delivery'].map((step, i, arr) => (
            <div key={step} className="flex items-center gap-2">
              <span className="px-3 py-1.5 bg-[#f0f4ff] text-[#2563eb] text-[13px] font-medium rounded-full">{step}</span>
              {i < arr.length - 1 && <span className="text-[#c0c0c0] text-[13px]">→</span>}
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="space-y-16">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="text-[13px] font-mono text-[#2563eb] mb-2">{step.n}</div>
                <h2
                  className="text-3xl md:text-4xl text-[#0a0a0a] mb-4"
                  style={{ fontFamily: 'DM Serif Display, serif' }}
                >
                  {step.title}
                </h2>
                <p className="text-[15px] text-[#737373] leading-relaxed mb-4">{step.desc}</p>
                <p className="text-[13px] text-[#c0c0c0] italic">{step.detail}</p>
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-60 object-cover rounded-2xl bg-[#e5e5e5]"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mt-20 p-10 bg-[#fafafa] rounded-3xl border border-[#e5e5e5]">
          <h2
            className="text-3xl text-[#0a0a0a] mb-8 text-center"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            Typical timelines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { plan: 'Essential', time: '5 business days', rush: '3 days' },
              { plan: 'Professional', time: '3 business days', rush: '48 hours' },
              { plan: 'Premium', time: '3 business days', rush: '24–48 hours' },
            ].map(({ plan, time, rush }) => (
              <div key={plan} className="p-6 bg-white border border-[#e5e5e5] rounded-2xl">
                <div className="text-[13px] font-semibold text-[#0a0a0a] mb-3">{plan}</div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] text-[#737373]">Standard</span>
                  <span className="text-[14px] font-medium text-[#0a0a0a]">{time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[#737373]">Rush</span>
                  <span className="text-[14px] font-medium text-[#2563eb]">{rush}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => navigate('contact')}
            className="px-8 py-3.5 bg-[#0a0a0a] text-white text-[15px] font-medium rounded-full hover:bg-[#2563eb] transition-colors"
          >
            Start Your Project Today
          </button>
        </div>
      </div>
    </div>
  )
}
