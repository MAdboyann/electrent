import { useState } from 'react'
import GlassCard from '../components/GlassCard'

const TABS = ['Active Rentals', 'History', 'Wishlist', 'Profile']

const ACTIVE = [
  { name: 'Samsung 55" QLED TV', period: 'Jun 20 to Jun 27', progress: 60, img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=120&h=80&fit=crop' },
  { name: 'MacBook Pro 14" M3', period: 'Jun 20 to Jun 27', progress: 30, img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=120&h=80&fit=crop' },
]

const HISTORY = [
  { name: 'Sony WH-1000XM5', period: 'Jun 10 to Jun 15', total: '₹1,495', status: 'Returned' },
  { name: 'Dyson V15 Vacuum', period: 'May 1 to May 8', total: '₹3,143', status: 'Returned' },
  { name: 'PS5 Console', period: 'Apr 14 to Apr 16', total: '₹1,198', status: 'Returned' },
  { name: 'Bosch Drill Set', period: 'Mar 5 to Mar 7', total: '₹398', status: 'Cancelled' },
]

const WISHLIST = [
  { name: 'Sony Alpha A7 IV', pricePerDay: 1299, img: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=200&h=140&fit=crop' },
  { name: 'PS5 Console', pricePerDay: 599, img: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=200&h=140&fit=crop' },
  { name: 'Dyson V15 Detect', pricePerDay: 449, img: 'https://images.unsplash.com/photo-1558618047-f4f04cdbd879?w=200&h=140&fit=crop' },
]

export default function Account() {
  const [tab, setTab] = useState(0)

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-full bg-brand text-white text-xl font-bold flex items-center justify-center">A</div>
        <div>
          <div className="text-lg font-bold text-gray-900">Arjun Sharma</div>
          <div className="text-xs text-gray-400">arjun@email.com · Member since Jan 2025</div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 mb-5 border-b border-black/5">
        {TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={`px-4 py-2 text-xs font-bold transition-colors ${
              tab === i ? 'text-brand border-b-2 border-brand' : 'text-gray-400 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Active Rentals */}
      {tab === 0 && (
        <div className="flex flex-col gap-3">
          {ACTIVE.map(r => (
            <GlassCard key={r.name} className="p-4 flex gap-4 items-center">
              <img src={r.img} alt={r.name} className="w-16 h-12 rounded-xl object-cover" />
              <div className="flex-1">
                <div className="text-xs font-bold text-gray-900 mb-0.5">{r.name}</div>
                <div className="text-[10px] text-gray-400 mb-2">{r.period}</div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand rounded-full" style={{ width: `${r.progress}%` }} />
                </div>
                <div className="text-[9.5px] text-gray-400 mt-1">{r.progress}% of rental period elapsed</div>
              </div>
              <div className="flex flex-col gap-2">
                <button className="text-[9.5px] font-semibold text-brand border border-brand/20 bg-brand/5 px-3 py-1.5 rounded-lg">Extend</button>
                <button className="text-[9.5px] font-semibold text-gray-500 border border-black/10 px-3 py-1.5 rounded-lg">Return Early</button>
              </div>
            </GlassCard>
          ))}
          {ACTIVE.length === 0 && (
            <GlassCard className="p-10 text-center">
              <i className="ti ti-package-off text-3xl text-gray-200 block mb-2" />
              <div className="text-sm text-gray-400">No active rentals.</div>
            </GlassCard>
          )}
        </div>
      )}

      {/* History */}
      {tab === 1 && (
        <GlassCard className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider border-b border-black/5">
                <th className="text-left p-3">Product</th>
                <th className="text-left p-3">Period</th>
                <th className="text-left p-3">Total</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {HISTORY.map(h => (
                <tr key={h.name} className="border-b border-black/5 hover:bg-brand/2 transition-colors">
                  <td className="p-3 text-xs font-semibold text-gray-800">{h.name}</td>
                  <td className="p-3 text-xs text-gray-500">{h.period}</td>
                  <td className="p-3 text-xs font-bold text-brand">{h.total}</td>
                  <td className="p-3">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${h.status === 'Returned' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {h.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}

      {/* Wishlist */}
      {tab === 2 && (
        <div className="grid grid-cols-3 gap-3">
          {WISHLIST.map(w => (
            <GlassCard key={w.name} className="overflow-hidden glass-hover">
              <div className="h-28 overflow-hidden">
                <img src={w.img} alt={w.name} className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="p-3">
                <div className="text-xs font-bold text-gray-900 mb-1">{w.name}</div>
                <div className="text-sm font-bold text-brand mb-2">₹{w.pricePerDay.toLocaleString('en-IN')}<span className="text-[9px] text-gray-400 font-normal"> / day</span></div>
                <button className="btn-primary w-full text-xs py-2">Add to Cart</button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Profile */}
      {tab === 3 && (
        <GlassCard className="p-6 max-w-lg">
          <div className="text-sm font-bold text-gray-900 mb-4">Personal Information</div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">First Name</label>
              <input className="input" defaultValue="Arjun" />
            </div>
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Last Name</label>
              <input className="input" defaultValue="Sharma" />
            </div>
          </div>
          <div className="mb-3">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Email</label>
            <input className="input" defaultValue="arjun@email.com" type="email" />
          </div>
          <div className="mb-5">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Phone</label>
            <input className="input" defaultValue="+91 98765 43210" />
          </div>
          <button className="btn-primary">Save Changes</button>
        </GlassCard>
      )}
    </div>
  )
}
