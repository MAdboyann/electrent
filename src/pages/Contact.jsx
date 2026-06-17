import { useState } from 'react'
import GlassCard from '../components/GlassCard'

const CHANNELS = [
  { icon: 'ti-mail', label: 'Email', val: 'support@electrent.in', hours: 'Mon to Sat, 9 AM to 8 PM' },
  { icon: 'ti-brand-whatsapp', label: 'WhatsApp', val: '+91 98765 43210', hours: 'Daily, 8 AM to 10 PM' },
  { icon: 'ti-phone', label: 'Phone', val: '1800 123 4567', hours: 'Mon to Fri, 9 AM to 7 PM' },
]

const TOPICS = ['Delivery Issue', 'Billing Query', 'Product Damage', 'Extend Rental', 'Early Return', 'Other']

export default function Contact() {
  const [topic, setTopic] = useState('Delivery Issue')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="eyebrow mb-3"><i className="ti ti-headset" /> Support</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Get in Touch</h1>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed">We typically reply within 2 hours. Pick the channel that works best for you.</p>

      {/* Channels */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {CHANNELS.map(c => (
          <GlassCard key={c.label} className="p-4 glass-hover">
            <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center mb-3">
              <i className={`ti ${c.icon} text-brand text-xl`} />
            </div>
            <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">{c.label}</div>
            <div className="text-[12.5px] font-bold text-gray-900 mb-0.5">{c.val}</div>
            <div className="text-[10px] text-gray-400">{c.hours}</div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_240px] gap-4">
        {/* Form */}
        <GlassCard className="p-5">
          <div className="text-sm font-bold text-gray-900 mb-4">Send us a message</div>
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <i className="ti ti-check text-green-600 text-2xl" />
              </div>
              <div className="text-sm font-bold text-gray-900 mb-1">Message sent!</div>
              <p className="text-xs text-gray-400">We'll get back to you within 2 hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-4 text-brand text-xs font-bold">Send another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Your Name</label>
                  <input className="input" placeholder="Arjun Sharma" required />
                </div>
                <div>
                  <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Email Address</label>
                  <input className="input" type="email" placeholder="arjun@email.com" required />
                </div>
              </div>
              <div className="mb-3">
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Order ID (optional)</label>
                <input className="input" placeholder="ER-2026-XXXXX" />
              </div>
              <div className="mb-4">
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Message</label>
                <textarea className="input resize-none" rows={4} placeholder="Tell us how we can help you..." required />
              </div>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          )}
        </GlassCard>

        {/* Info */}
        <div className="flex flex-col gap-3">
          <GlassCard className="p-4">
            <div className="text-xs font-bold text-gray-900 mb-3">Topic Quick-Select</div>
            <div className="grid grid-cols-2 gap-1.5">
              {TOPICS.map(t => (
                <button
                  key={t}
                  onClick={() => setTopic(t)}
                  className={`py-1.5 px-2 rounded-lg text-[9.5px] font-semibold border text-center transition-colors ${
                    topic === t ? 'bg-brand text-white border-brand' : 'border-black/10 text-gray-500 hover:border-brand hover:text-brand'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="text-xs font-bold text-gray-900 mb-3">Office Info</div>
            {[
              { icon: 'ti-map-pin', key: 'Address', val: '204, Indiranagar, Bengaluru 560038' },
              { icon: 'ti-clock', key: 'Support Hours', val: 'Mon to Sat: 9 AM to 8 PM\nSun: 10 AM to 4 PM' },
              { icon: 'ti-bolt', key: 'Avg Response', val: 'Under 2 hours on weekdays' },
            ].map(({ icon, key, val }) => (
              <div key={key} className="flex gap-3 mb-3 last:mb-0">
                <div className="w-7 h-7 rounded-lg bg-brand/8 flex items-center justify-center flex-shrink-0">
                  <i className={`ti ${icon} text-brand text-sm`} />
                </div>
                <div>
                  <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{key}</div>
                  <div className="text-[10.5px] text-gray-700 mt-0.5 whitespace-pre-line">{val}</div>
                </div>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
