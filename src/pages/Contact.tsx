import { useState } from 'react'

const packages = ['Essential ($299)', 'Professional ($699)', 'Premium ($1,499)', 'Custom / Retainer', 'Not sure yet']
const deadlines = ['Rush – 48 hours', 'Standard – 3 days', '5 business days', '1–2 weeks', 'No rush']
const countries = ['United States', 'United Kingdom', 'United Arab Emirates', 'Australia', 'Canada', 'Germany', 'Singapore', 'India', 'Other']

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    company: '',
    country: '',
    email: '',
    package: '',
    deadline: '',
    driveLink: '',
    brandNotes: '',
    notes: '',
  })

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="pt-24 pb-20 px-6 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-[#2563eb] rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-white text-2xl">✓</span>
          </div>
          <h2
            className="text-4xl text-[#0a0a0a] mb-3"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            Request received!
          </h2>
          <p className="text-[16px] text-[#737373] leading-relaxed">
            We'll review your brief and respond within 2 business hours with next steps and a project confirmation.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-8 px-6 py-3 border border-[#e5e5e5] rounded-full text-[14px] hover:border-[#0a0a0a] transition-colors"
          >
            Submit another project
          </button>
        </div>
      </div>
    )
  }

  const inputClass = "w-full px-4 py-3 border border-[#e5e5e5] rounded-xl text-[14px] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/10 transition-all"
  const labelClass = "block text-[13px] font-medium text-[#0a0a0a] mb-2"

  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="pt-8 mb-16">
          <p className="text-[13px] text-[#2563eb] font-medium uppercase tracking-widest mb-3">Contact</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h1
                className="text-5xl md:text-6xl text-[#0a0a0a] mb-5"
                style={{ fontFamily: 'DM Serif Display, serif' }}
              >
                Start your
                <br />
                <em className="not-italic text-[#2563eb]">project.</em>
              </h1>
              <p className="text-[16px] text-[#737373] leading-relaxed mb-8 max-w-sm">
                Fill out the brief below and we'll get back to you within 2 business hours with a project plan and deposit link.
              </p>

              {/* Contact details */}
              <div className="space-y-4">
                {[
                  { icon: '✉', label: 'Email', value: 'hello@slidecraft.studio' },
                  { icon: '⏱', label: 'Response time', value: 'Within 2 business hours' },
                  { icon: '🔒', label: 'Confidential', value: 'NDA available on request' },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#f0f4ff] rounded-xl flex items-center justify-center text-[18px]">
                      {icon}
                    </div>
                    <div>
                      <div className="text-[12px] text-[#737373]">{label}</div>
                      <div className="text-[14px] font-medium">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Booking embed placeholder */}
              <div className="mt-10 p-6 border border-[#e5e5e5] rounded-2xl bg-[#fafafa]">
                <div className="text-[14px] font-semibold mb-1">Prefer to talk first?</div>
                <p className="text-[13px] text-[#737373] mb-4">Book a free 15-minute discovery call directly in your calendar.</p>
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2.5 bg-[#0a0a0a] text-white text-[13px] font-medium rounded-full hover:bg-[#2563eb] transition-colors"
                >
                  Book via Calendly →
                </a>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Sarah Chen"
                    value={form.name}
                    onChange={set('name')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Company</label>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={form.company}
                    onChange={set('company')}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@acmecorp.com"
                    value={form.email}
                    onChange={set('email')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Country</label>
                  <select value={form.country} onChange={set('country')} className={inputClass}>
                    <option value="">Select country</option>
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Package *</label>
                  <select required value={form.package} onChange={set('package')} className={inputClass}>
                    <option value="">Select a package</option>
                    {packages.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Deadline</label>
                  <select value={form.deadline} onChange={set('deadline')} className={inputClass}>
                    <option value="">Select timeline</option>
                    {deadlines.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Google Drive / Dropbox Link</label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/..."
                  value={form.driveLink}
                  onChange={set('driveLink')}
                  className={inputClass}
                />
                <p className="text-[12px] text-[#737373] mt-1.5">Share your existing slides, content, and brand assets here.</p>
              </div>

              <div>
                <label className={labelClass}>Brand Guidelines</label>
                <input
                  type="text"
                  placeholder="Link to brand book, or describe your brand colors and fonts"
                  value={form.brandNotes}
                  onChange={set('brandNotes')}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Project Notes</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your presentation goals, audience, key messages, and anything else we should know..."
                  value={form.notes}
                  onChange={set('notes')}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* File upload UI */}
              <div className="border-2 border-dashed border-[#e5e5e5] rounded-xl p-6 text-center hover:border-[#2563eb] transition-colors cursor-pointer">
                <div className="text-2xl mb-2">📎</div>
                <p className="text-[14px] text-[#737373]">
                  Drop files here or <span className="text-[#2563eb] font-medium">browse</span>
                </p>
                <p className="text-[12px] text-[#c0c0c0] mt-1">PPT, PPTX, PDF, Word — up to 50MB each</p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#0a0a0a] text-white text-[15px] font-medium rounded-full hover:bg-[#2563eb] transition-colors duration-200"
              >
                Submit Project Brief →
              </button>

              <p className="text-[12px] text-[#737373] text-center">
                We'll respond within 2 business hours. No commitment required.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
