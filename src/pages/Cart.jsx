import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import GlassCard from '../components/GlassCard'

const SLOTS = [
  { time: '9 AM to 1 PM', label: 'Morning' },
  { time: '1 PM to 5 PM', label: 'Afternoon' },
  { time: '5 PM to 9 PM', label: 'Evening' },
]
const PERIOD_DAYS = { Day: 1, Week: 7, Month: 30 }

export default function Cart() {
  const { items, removeItem, updatePeriod } = useCartStore()
  const navigate = useNavigate()
  const [slot, setSlot] = useState(1)
  const [city, setCity] = useState('Bengaluru')
  const [promoCode, setPromoCode] = useState('')

  const delivery = 99
  const subtotal = items.reduce((sum, item) => {
    const days = PERIOD_DAYS[item.period] || 1
    return sum + item.pricePerDay * days
  }, 0)
  const total = subtotal + delivery

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <i className="ti ti-shopping-cart-off text-5xl text-gray-200 block mb-4" />
        <div className="text-lg font-bold text-gray-700 mb-2">Your cart is empty</div>
        <p className="text-sm text-gray-400 mb-6">Browse products and add items to start renting.</p>
        <Link to="/browse" className="btn-primary inline-block">Browse Products</Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-xl font-bold text-gray-900 mb-5">Your Cart ({items.length} item{items.length !== 1 ? 's' : ''})</h1>
      <div className="grid grid-cols-[1fr_280px] gap-4">
        {/* Left */}
        <div className="flex flex-col gap-4">
          {/* Items */}
          <GlassCard className="p-4">
            <div className="text-xs font-bold text-gray-900 mb-3">Rental Items</div>
            <div className="flex flex-col divide-y divide-black/5">
              {items.map(item => {
                const days = PERIOD_DAYS[item.period] || 1
                const lineTotal = item.pricePerDay * days
                return (
                  <div key={item.id} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-[8.5px] font-bold text-brand uppercase tracking-wider">{item.category}</div>
                      <div className="text-[12px] font-bold text-gray-900 mb-2">{item.name}</div>
                      {/* Period toggle */}
                      <div className="flex border border-black/10 rounded-lg overflow-hidden w-fit mb-2">
                        {['Day','Week','Month'].map(p => (
                          <button
                            key={p}
                            onClick={() => updatePeriod(item.id, p)}
                            className={`px-3 py-1 text-[9.5px] font-semibold transition-colors ${
                              item.period === p ? 'bg-brand text-white' : 'text-gray-500 hover:text-brand'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-brand">
                          ₹{lineTotal.toLocaleString('en-IN')}
                          <span className="text-[9px] text-gray-400 font-normal"> / {days} day{days > 1 ? 's' : ''}</span>
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[9.5px] font-semibold text-red-500 bg-red-50 border border-red-100 px-2 py-1 rounded-lg"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </GlassCard>

          {/* Delivery */}
          <GlassCard className="p-4">
            <div className="text-xs font-bold text-gray-900 mb-3">Delivery Details</div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div>
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Full Name</label>
                <input className="input" placeholder="Arjun Sharma" />
              </div>
              <div>
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Phone</label>
                <input className="input" placeholder="+91 98765 43210" />
              </div>
            </div>
            <div className="mb-2">
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Delivery Address</label>
              <input className="input" placeholder="Flat 204, Indiranagar, Bengaluru" />
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div>
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">City</label>
                <select className="input" value={city} onChange={e => setCity(e.target.value)}>
                  {['Bengaluru','Mumbai','Delhi','Hyderabad','Pune','Chennai'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Pincode</label>
                <input className="input" placeholder="560038" />
              </div>
            </div>
            <div className="text-xs font-bold text-gray-900 mb-2">Delivery Slot</div>
            <div className="grid grid-cols-3 gap-2">
              {SLOTS.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setSlot(i)}
                  className={`py-2 px-2 rounded-xl border text-center transition-colors ${
                    slot === i ? 'bg-brand text-white border-brand' : 'border-black/10 hover:border-brand'
                  }`}
                >
                  <div className={`text-[9.5px] font-bold ${slot === i ? 'text-white' : 'text-gray-700'}`}>{s.time}</div>
                  <div className={`text-[8.5px] ${slot === i ? 'text-white/70' : 'text-gray-400'}`}>{s.label}</div>
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right: Summary */}
        <div>
          <GlassCard className="p-4">
            <div className="text-xs font-bold text-gray-900 mb-3">Order Summary</div>
            <div className="flex flex-col gap-2 mb-3">
              {items.map(item => {
                const days = PERIOD_DAYS[item.period] || 1
                return (
                  <div key={item.id} className="flex justify-between text-[11px] text-gray-500">
                    <span className="truncate mr-2">{item.name.split(' ').slice(0,3).join(' ')} ({days}d)</span>
                    <span className="flex-shrink-0">₹{(item.pricePerDay * days).toLocaleString('en-IN')}</span>
                  </div>
                )
              })}
              <div className="flex justify-between text-[11px] text-gray-500">
                <span>Delivery Fee</span>
                <span>₹{delivery}</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-500">
                <span>Promo Discount</span>
                <span className="text-green-600">Not applied</span>
              </div>
            </div>
            <div className="border-t border-black/8 pt-2 mb-3 flex justify-between font-bold text-sm">
              <span>Total</span>
              <span className="text-brand">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[9.5px] text-gray-400 mb-4">
              <span>Security Deposit (refundable)</span>
              <span>₹5,000</span>
            </div>
            {/* Promo */}
            <div className="flex gap-2 mb-3">
              <input
                className="input flex-1"
                placeholder="Promo code"
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
              />
              <button className="px-3 py-2 bg-gray-900 text-white text-[11px] font-bold rounded-xl">Apply</button>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="btn-primary w-full text-center"
            >
              Proceed to Checkout
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
