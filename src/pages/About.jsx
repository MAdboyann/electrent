import { Link } from 'react-router-dom'
import GlassCard from '../components/GlassCard'

const STATS = [
  { val: '12K+', label: 'Happy Renters' },
  { val: '1,400+', label: 'Products Listed' },
  { val: '18', label: 'Cities Covered' },
  { val: '4.9 ★', label: 'Avg Rating' },
]

const MISSIONS = [
  { icon: 'ti-leaf', title: 'Sustainable Consumption', desc: 'Renting means fewer products manufactured and discarded. We are building a circular economy for electronics.' },
  { icon: 'ti-wallet', title: 'Affordable Access', desc: 'Get a ₹1.5L OLED TV for ₹999 per day. Premium gear should not require premium ownership.' },
  { icon: 'ti-shield-check', title: 'Zero Risk Rentals', desc: 'Every item is sanitized, tested, and insured. Our damage policy ensures you are always protected.' },
  { icon: 'ti-truck-delivery', title: 'Doorstep Delivery', desc: 'Same-day and next-day delivery across 18 cities. We handle setup, pickup, and everything in between.' },
]

const HOW = [
  { num: 1, icon: 'ti-search', title: 'Browse and Pick', desc: 'Search from 1,400+ products across appliances, electronics, and tools.' },
  { num: 2, icon: 'ti-calendar', title: 'Set Your Dates', desc: 'Choose daily, weekly, or monthly rental periods. Flexible to the day.' },
  { num: 3, icon: 'ti-credit-card', title: 'Pay Securely', desc: 'Card, UPI, GPay, or cash on delivery. A refundable deposit is held during rental.' },
  { num: 4, icon: 'ti-home', title: 'Delivered and Collected', desc: 'We deliver, you enjoy, we pick it up. Simple as that.' },
]

const TEAM = [
  { name: 'Arjun Mehta', role: 'CEO, Co-founder', bio: 'Ex-Swiggy. Built ElectRent to solve his own problem of moving cities every two years.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces' },
  { name: 'Priya Nair', role: 'CTO, Co-founder', bio: 'Full-stack engineer. Previously at Razorpay. Obsessed with zero to one product building.', img: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&h=120&fit=crop&crop=faces' },
  { name: 'Rohit Desai', role: 'COO, Operations', bio: 'Built the 18-city delivery network from scratch in 8 months. Supply chain veteran.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=faces' },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="text-center px-5 pt-10 pb-8" style={{ background: 'linear-gradient(180deg,rgba(15,45,92,0.04) 0%,transparent 100%)' }}>
        <div className="eyebrow mb-3"><i className="ti ti-bolt" /> Our Story</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">
          Rent Smarter.<br /><span className="text-brand">Live Better.</span>
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed mb-8">
          ElectRent was built on a simple idea. Why own expensive appliances and electronics when you can rent premium gear on demand, with zero hassle and full flexibility?
        </p>
        <div className="flex justify-center gap-10">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-brand">{s.val}</div>
              <div className="text-[9.5px] text-gray-400 font-semibold mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="max-w-4xl mx-auto px-5 mb-8">
        <div className="section-title">Why ElectRent?</div>
        <div className="section-sub">We believe access beats ownership, especially for high-value electronics and appliances.</div>
        <div className="grid grid-cols-2 gap-3">
          {MISSIONS.map(m => (
            <GlassCard key={m.title} className="p-4 glass-hover">
              <div className="w-9 h-9 rounded-xl bg-brand/8 flex items-center justify-center mb-3">
                <i className={`ti ${m.icon} text-brand text-lg`} />
              </div>
              <div className="text-xs font-bold text-gray-900 mb-1">{m.title}</div>
              <div className="text-[10.5px] text-gray-500 leading-relaxed">{m.desc}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-5 mb-8">
        <div className="section-title">How It Works</div>
        <div className="section-sub">Rent in 4 simple steps, from browse to doorstep delivery.</div>
        <div className="grid grid-cols-4 gap-3">
          {HOW.map(s => (
            <GlassCard key={s.num} className="p-4 text-center">
              <div className="w-7 h-7 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">{s.num}</div>
              <i className={`ti ${s.icon} text-brand text-2xl block mb-2`} />
              <div className="text-[10.5px] font-bold text-gray-900 mb-1">{s.title}</div>
              <div className="text-[9.5px] text-gray-400 leading-relaxed">{s.desc}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-4xl mx-auto px-5 mb-8">
        <div className="section-title">Meet the Team</div>
        <div className="section-sub">The people behind ElectRent.</div>
        <div className="grid grid-cols-3 gap-3">
          {TEAM.map(t => (
            <GlassCard key={t.name} className="p-5 text-center glass-hover">
              <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full mx-auto mb-3 object-cover border-2 border-brand/10" />
              <div className="text-xs font-bold text-gray-900">{t.name}</div>
              <div className="text-[10px] text-brand font-semibold mb-2">{t.role}</div>
              <div className="text-[9.5px] text-gray-400 leading-relaxed">{t.bio}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-5 mb-14">
        <div className="rounded-card-lg p-7 flex items-center justify-between" style={{ background: 'linear-gradient(135deg,#0F2D5C,#1E4A8C)', boxShadow: '0 8px 28px rgba(15,45,92,0.3)' }}>
          <div>
            <h2 className="text-lg font-bold text-white mb-1">Start renting today.</h2>
            <p className="text-xs text-white/70">Join 12,000+ renters saving money on premium electronics.</p>
          </div>
          <Link to="/browse" className="px-5 py-2.5 bg-white text-brand font-bold text-sm rounded-xl hover:bg-blue-50 transition-colors">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}
