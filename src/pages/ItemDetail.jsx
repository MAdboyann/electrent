import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { useCartStore } from '../store/cartStore'
import GlassCard from '../components/GlassCard'

const PERIOD_DAYS = { Day: 1, Week: 7, Month: 30 }

export default function ItemDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = PRODUCTS.find(p => p.id === +id) || PRODUCTS[0]
  const addItem = useCartStore(s => s.addItem)

  const [period, setPeriod] = useState('Week')
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0])
  const [activeTab, setActiveTab] = useState('overview')

  const days = PERIOD_DAYS[period]
  const total = product.pricePerDay * days

  const endDate = new Date(startDate)
  endDate.setDate(endDate.getDate() + days)
  const endStr = endDate.toISOString().split('T')[0]

  const handleAddToCart = () => {
    addItem(product, period, startDate, endStr)
    navigate('/cart')
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[10px] text-gray-400 mb-5">
        <Link to="/" className="hover:text-brand no-underline">Home</Link>
        <i className="ti ti-chevron-right text-xs" />
        <Link to="/browse" className="hover:text-brand no-underline">Browse</Link>
        <i className="ti ti-chevron-right text-xs" />
        <span className="text-gray-600 font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Left: Image */}
        <div>
          <GlassCard className="overflow-hidden mb-3">
            <div className="h-72 overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </GlassCard>
          {/* Thumbnails placeholder */}
          <div className="flex gap-2">
            {[0,1,2].map(i => (
              <div key={i} className={`glass rounded-xl overflow-hidden w-16 h-12 cursor-pointer ${i === 0 ? 'ring-2 ring-brand' : ''}`}>
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div>
          <div className="text-[9.5px] font-bold text-brand uppercase tracking-wider mb-1">{product.category}</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2 leading-snug">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-amber-400 font-bold">★ {product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${product.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
              {product.available ? 'In Stock' : 'Unavailable'}
            </span>
          </div>

          {/* Pricing */}
          <GlassCard className="p-4 mb-4">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Rental Period</div>
            <div className="flex gap-2 mb-4">
              {['Day', 'Week', 'Month'].map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-colors ${
                    period === p ? 'bg-brand text-white border-brand' : 'border-black/10 text-gray-600 hover:border-brand'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="mb-3">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="input"
              />
            </div>

            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Duration</span>
              <span className="font-semibold">{days} day{days > 1 ? 's' : ''}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Return by</span>
              <span className="font-semibold">{endStr}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Rate</span>
              <span className="font-semibold">₹{product.pricePerDay.toLocaleString('en-IN')} / day</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mb-3">
              <span>Deposit (refundable)</span>
              <span className="font-semibold">₹{product.deposit.toLocaleString('en-IN')}</span>
            </div>

            <div className="border-t border-black/5 pt-3 mb-4 flex justify-between">
              <span className="font-bold text-gray-900">Rental Total</span>
              <span className="text-xl font-bold text-brand">₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button onClick={handleAddToCart} className="btn-primary w-full text-center">
              Add to Cart
            </button>
          </GlassCard>

          {/* Perks */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: 'ti-truck-delivery', text: 'Same-day delivery' },
              { icon: 'ti-shield-check', text: 'Insured and tested' },
              { icon: 'ti-refresh', text: 'Free pickup' },
              { icon: 'ti-headset', text: '24x7 support' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-[10.5px] text-gray-600">
                <i className={`ti ${icon} text-brand`} />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8">
        <div className="flex gap-1 mb-4 border-b border-black/5">
          {['overview', 'specs', 'reviews'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-bold capitalize transition-colors ${
                activeTab === tab ? 'text-brand border-b-2 border-brand' : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        {activeTab === 'overview' && (
          <GlassCard className="p-5">
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </GlassCard>
        )}
        {activeTab === 'specs' && (
          <GlassCard className="p-5">
            <div className="grid grid-cols-2 gap-3">
              {[['Brand', product.brand], ['Category', product.category], ['Rating', `${product.rating} / 5`], ['Condition', 'Excellent'], ['Availability', 'In Stock'], ['Minimum Rental', '1 day']].map(([k,v]) => (
                <div key={k} className="flex justify-between border-b border-black/5 pb-2">
                  <span className="text-xs text-gray-400 font-semibold">{k}</span>
                  <span className="text-xs text-gray-800 font-bold">{v}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        )}
        {activeTab === 'reviews' && (
          <GlassCard className="p-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl font-bold text-brand">{product.rating}</div>
              <div>
                <div className="text-amber-400 text-lg">{'★'.repeat(Math.round(product.rating))}</div>
                <div className="text-xs text-gray-400">{product.reviews} reviews</div>
              </div>
            </div>
            <p className="text-xs text-gray-500">Review details coming soon.</p>
          </GlassCard>
        )}
      </div>
    </div>
  )
}
