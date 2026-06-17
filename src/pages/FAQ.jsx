import { useState } from 'react'
import GlassCard from '../components/GlassCard'

const FAQS = [
  { q: 'How does the rental process work?', a: 'Browse products, choose your rental period (daily, weekly, or monthly), add to cart, and checkout. We deliver to your door and collect once the rental ends. The whole process takes about 3 minutes.' },
  { q: 'What is the minimum rental duration?', a: 'Most items have a minimum rental of 1 day. Some large appliances require a minimum of 7 days. You can see the minimum period on each product page before you book.' },
  { q: 'Is a security deposit required?', a: 'Yes. A refundable security deposit is collected at checkout. It is returned within 2 business days after the item is picked up and inspected. The deposit amount is shown clearly before payment.' },
  { q: 'What payment methods are accepted?', a: 'We accept all major credit and debit cards, UPI, Google Pay, PhonePe, Net Banking, and Cash on Delivery (for orders under ₹5,000). All payments are secured via Stripe.' },
  { q: 'Can I extend my rental period?', a: 'Yes, you can extend from your Account Dashboard up to 24 hours before the return date. The extension amount is prorated and charged to your original payment method.' },
  { q: 'What happens if I damage the product?', a: 'Normal wear is covered. For accidental damage, charges depend on the severity and your waiver plan. Check our Damage Policy page for full details. Adding a Standard or Premium Waiver at checkout significantly reduces your liability.' },
  { q: 'How does delivery work?', a: 'We deliver same-day or next-day across 18 cities. Choose a delivery slot (Morning: 9 AM to 1 PM, Afternoon: 1 PM to 5 PM, Evening: 5 PM to 9 PM). Our team sets up the device and makes sure everything works before leaving.' },
  { q: 'Can I return early?', a: 'Yes. Schedule an early pickup from your dashboard. Refunds for unused days are issued as ElectRent credits, valid for 12 months. Cash refunds are available for rentals of 7 days or longer.' },
]

const CATS = ['All', 'Rental Process', 'Delivery', 'Payments', 'Damage Policy', 'Returns']

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = FAQS.filter(f =>
    (search === '' || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="eyebrow mb-3"><i className="ti ti-help-circle" /> Help Center</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Frequently Asked Questions</h1>
      <p className="text-sm text-gray-500 mb-5 leading-relaxed">Quick answers to the most common questions about renting with ElectRent.</p>

      {/* Search */}
      <div className="flex items-center gap-2 glass rounded-xl px-3 py-2.5 mb-5">
        <i className="ti ti-search text-gray-400" />
        <input
          className="flex-1 bg-transparent border-none outline-none text-sm text-gray-700 placeholder:text-gray-400"
          placeholder="Search FAQs..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Category pills */}
      <div className="flex gap-2 flex-wrap mb-5">
        {CATS.map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-full text-[10.5px] font-semibold border transition-colors ${
              cat === c ? 'bg-brand text-white border-brand' : 'border-black/10 text-gray-500 hover:border-brand hover:text-brand'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="flex flex-col gap-2 mb-8">
        {filtered.map((faq, i) => (
          <div
            key={i}
            className="glass rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left gap-3"
            >
              <span className="text-[12px] font-semibold text-gray-900">{faq.q}</span>
              <i className={`ti ti-chevron-down text-gray-400 text-base flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && (
              <div className="px-4 pb-4 border-t border-black/5">
                <p className="text-[11.5px] text-gray-600 leading-relaxed pt-3">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <GlassCard className="p-8 text-center">
            <i className="ti ti-search-off text-3xl text-gray-200 block mb-2" />
            <div className="text-sm text-gray-400">No FAQs match your search.</div>
          </GlassCard>
        )}
      </div>

      {/* Support strip */}
      <div
        className="rounded-card p-5 flex items-center justify-between"
        style={{ background: 'linear-gradient(135deg,#0F2D5C,#1E4A8C)', boxShadow: '0 8px 28px rgba(15,45,92,0.3)' }}
      >
        <div>
          <div className="text-[10px] text-white/60 mb-0.5">Need more help?</div>
          <h3 className="text-sm font-bold text-white">Talk to our support team.</h3>
          <p className="text-xs text-white/70 mt-0.5">Available Mon to Sat, 9 AM to 8 PM. Avg response under 2 hours.</p>
        </div>
        <button className="px-4 py-2 bg-white text-brand text-xs font-bold rounded-xl hover:bg-blue-50 transition-colors">
          Chat with Us
        </button>
      </div>
    </div>
  )
}
