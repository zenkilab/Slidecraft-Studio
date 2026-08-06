import { useState } from 'react'

const categories = ['All', 'Pitch Deck', 'Business', 'Sales', 'Marketing', 'Education', 'Startup', 'Investor']

const items = [
  { id: 1, title: 'Series A Pitch Deck', category: 'Pitch Deck', client: 'FinTech Startup', slides: 28, year: '2025', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&h=480&fit=crop&auto=format' },
  { id: 2, title: 'Annual Report 2025', category: 'Business', client: 'Global Corp', slides: 42, year: '2025', img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&h=480&fit=crop&auto=format' },
  { id: 3, title: 'Product Launch Deck', category: 'Sales', client: 'SaaS Company', slides: 20, year: '2025', img: 'https://images.unsplash.com/photo-1758691736490-03d39c292d7a?w=700&h=480&fit=crop&auto=format' },
  { id: 4, title: 'Investor Relations 2025', category: 'Investor', client: 'Listed Co.', slides: 35, year: '2025', img: 'https://images.unsplash.com/photo-1758691736764-2a88e313b1f2?w=700&h=480&fit=crop&auto=format' },
  { id: 5, title: 'Brand Strategy', category: 'Marketing', client: 'Creative Agency', slides: 25, year: '2025', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=700&h=480&fit=crop&auto=format' },
  { id: 6, title: 'Company Overview', category: 'Business', client: 'Enterprise Ltd.', slides: 18, year: '2025', img: 'https://images.unsplash.com/photo-1758691736508-a85d1f7d5a77?w=700&h=480&fit=crop&auto=format' },
  { id: 7, title: 'Pre-Seed Pitch', category: 'Startup', client: 'EdTech Co.', slides: 14, year: '2025', img: 'https://images.unsplash.com/photo-1681949103006-70066fb25dfe?w=700&h=480&fit=crop&auto=format' },
  { id: 8, title: 'Sales Enablement Kit', category: 'Sales', client: 'B2B Platform', slides: 32, year: '2024', img: 'https://images.unsplash.com/photo-1758691736664-0b83e4f1215e?w=700&h=480&fit=crop&auto=format' },
  { id: 9, title: 'University Keynote', category: 'Education', client: 'MIT Sloan', slides: 60, year: '2024', img: 'https://images.unsplash.com/photo-1758691736484-4914d363a3cc?w=700&h=480&fit=crop&auto=format' },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? items : items.filter(i => i.category === active)

  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="pt-8 mb-14">
          <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Our Work</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1
              className="text-5xl md:text-6xl text-[#0a0a0a]"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              Portfolio.
            </h1>
            <p className="text-[16px] text-[#737373] max-w-md">
              A selection of presentation design work across industries, formats, and scales.
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                active === cat
                  ? 'bg-[#0a0a0a] text-white'
                  : 'bg-[#f5f5f5] text-[#737373] hover:bg-[#e5e5e5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(item => (
            <div key={item.id} className="group relative overflow-hidden rounded-2xl bg-[#e5e5e5] cursor-pointer">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-[12px] text-white/60 mb-1">{item.client} · {item.slides} slides</p>
                <h3 className="text-[17px] font-semibold text-white">{item.title}</h3>
              </div>
              <div className="absolute top-4 left-4 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[11px] font-medium text-[#0a0a0a]">
                {item.category}
              </div>
              <div className="absolute top-4 right-4 px-2.5 py-1 bg-black/40 backdrop-blur-sm rounded-full text-[11px] text-white/80">
                {item.year}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#737373]">No projects in this category yet.</div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 p-10 bg-[#fafafa] rounded-3xl text-center border border-[#e5e5e5]">
          <h3
            className="text-3xl text-[#0a0a0a] mb-3"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            Want to see more?
          </h3>
          <p className="text-[15px] text-[#737373] mb-6">Browse our full archive or let's discuss your project.</p>
          <a
            href="mailto:hello@slidecraft.studio"
            className="inline-block px-6 py-3 bg-[#0a0a0a] text-white text-[14px] font-medium rounded-full hover:bg-[#2563eb] transition-colors"
          >
            Request Portfolio PDF
          </a>
        </div>
      </div>
    </div>
  )
}
