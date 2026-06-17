import { Link } from 'react-router-dom'
import { PRODUCTS, CATEGORIES } from '../data/products'
import ProductCard from '../components/ProductCard'
import GlassCard from '../components/GlassCard'

const HERO_STATS = [
  { val: '12K+', label: 'Happy Renters' },
  { val: '1,400+', label: 'Products' },
  { val: '18', label: 'Cities' },
  { val: '4.9 ★', label: 'Avg Rating' },
]

const HOW_STEPS = [
  { icon: 'ti-search', num: 1, title: 'Browse and Pick', desc: 'Search from 1,400+ products across appliances, electronics, and tools.' },
  { icon: 'ti-calendar', num: 2, title: 'Set Your Dates', desc: 'Choose daily, weekly, or monthly rental periods. Flexible to the day.' },
  { icon: 'ti-credit-card', num: 3, title: 'Pay Securely', desc: 'Card, UPI, GPay, or cash on delivery. Deposit returned after pickup.' },
  { icon: 'ti-home', num: 4, title: 'Delivered and Collected', desc: 'We deliver, you enjoy, we pick it up. Simple as that.' },
]

export default function Home() {
  const featured = PRODUCTS.slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section
        className="relative px-5 pt-14 pb-12 text-center overflow-hidden"
        style={{ background: 'linear-gradient(160deg,rgba(15,45,92,0.06) 0%,rgba(15,45,92,0.02) 50%,transparent 100%)' }}
      >
        {/* Glow blobs */}
        <div
          className="absolute top-0 left-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(15,45,92,0.08)', transform: 'translate(-50%,-40%)' }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="eyebrow mb-3">
            <i className="ti ti-bolt" /> India's Premier Electronics Rental Platform
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
            Rent Premium Electronics.<br />
            <span className="text-brand">No Ownership Required.</span>
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-md mx-auto">
            Get any appliance, gadget, or power tool delivered to your door. Daily, weekly, or monthly — with zero long-term commitment.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/browse" className="btn-primary px-7 py-3">Browse Products</Link>
            <Link to="/request" className="btn-secondary px-7 py-3">Request an Item</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-10 mt-12">
          {HERO_STATS.map(s => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-brand">{s.val}</div>
              <div className="text-[9.5px] text-gray-400 font-semibold mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto px-5 mb-10">
        <div className="section-title">Browse by Category</div>
        <div className="section-sub">Find what you need across every category.</div>
        <div className="grid grid-cols-4 gap-3">
          {CATEGORIES.filter(c => c.name !== 'All Products').map(cat => (
            <Link
              key={cat.name}
              to={`/browse?category=${encodeURIComponent(cat.name)}`}
              className="glass rounded-card p-4 glass-hover text-center no-underline"
            >
              <i className={`ti ${cat.icon} text-2xl text-brand mb-2 block`} />
              <div className="text-[11px] font-bold text-gray-900">{cat.name}</div>
              <div className="text-[9.5px] text-gray-400">{cat.count} items</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-5xl mx-auto px-5 mb-10">
        <div className="flex items-center justify-between mb-1">
          <div className="section-title">Featured Products</div>
          <Link to="/browse" className="text-brand text-xs font-bold no-underline">View all</Link>
        </div>
        <div className="section-sub">Hand-picked top rentals this week.</div>
        <div className="grid grid-cols-4 gap-3">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-5xl mx-auto px-5 mb-14">
        <div className="text-center mb-6">
          <div className="eyebrow mb-2"><i className="ti ti-sparkles" /> How It Works</div>
          <div className="section-title">Rent in 4 simple steps.</div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {HOW_STEPS.map(step => (
            <GlassCard key={step.num} className="p-5 text-center">
              <div className="w-7 h-7 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mx-auto mb-3">
                {step.num}
              </div>
              <i className={`ti ${step.icon} text-2xl text-brand mb-2 block`} />
              <div className="text-[11px] font-bold text-gray-900 mb-1">{step.title}</div>
              <div className="text-[9.5px] text-gray-500 leading-relaxed">{step.desc}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CTA Strip */}
      <div className="max-w-5xl mx-auto px-5 mb-14">
        <div
          className="rounded-card-lg p-8 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg,#0F2D5C,#1E4A8C)', boxShadow: '0 8px 28px rgba(15,45,92,0.3)' }}
        >
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Ready to rent smarter?</h2>
            <p className="text-xs text-white/70">Join 12,000+ renters saving money on premium electronics.</p>
          </div>
          <Link
            to="/browse"
            className="px-6 py-3 bg-white text-brand text-sm font-bold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Start Browsing
          </Link>
        </div>
      </div>
    </div>
  )
}
