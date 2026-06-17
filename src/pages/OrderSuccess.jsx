import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import GlassCard from '../components/GlassCard'

const ORDER_ID = `ER-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`

const TRACKING = [
  { label: 'Order Placed',     icon: 'ti-check',          done: true  },
  { label: 'Payment Confirmed', icon: 'ti-shield-check',  done: true  },
  { label: 'Preparing Item',   icon: 'ti-box',            done: true  },
  { label: 'Out for Delivery', icon: 'ti-truck-delivery', done: false, active: true },
  { label: 'Delivered',        icon: 'ti-home-check',     done: false },
]

const TARGET = new Date('2026-06-25T10:00:00')

function getCountdown() {
  const now = new Date()
  const diff = TARGET - now
  if (diff <= 0) return { h: '00', m: '00', s: '00' }
  const h = String(Math.floor(diff / 3600000)).padStart(2, '0')
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0')
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0')
  return { h, m, s }
}

export default function OrderSuccess() {
  const [cd, setCd] = useState(getCountdown())
  useEffect(() => {
    const t = setInterval(() => setCd(getCountdown()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Confirmation */}
      <div className="text-center mb-8">
        <div
          className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg,#0F2D5C,#1E4A8C)', boxShadow: '0 8px 24px rgba(15,45,92,0.3)' }}
        >
          <i className="ti ti-check text-white text-3xl" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-sm text-gray-500">Your rental is booked. Order ID: <span className="font-bold text-brand">{ORDER_ID}</span></p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        {/* Countdown */}
        <GlassCard className="p-5 text-center">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Delivery Countdown</div>
          <div className="flex justify-center gap-3">
            {[{ v: cd.h, l: 'Hours' }, { v: cd.m, l: 'Minutes' }, { v: cd.s, l: 'Seconds' }].map(({ v, l }) => (
              <div key={l}>
                <div className="text-3xl font-bold text-brand font-inter">{v}</div>
                <div className="text-[8.5px] text-gray-400">{l}</div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 mt-3">Est. delivery: Jun 25, 10 AM to 1 PM</p>
        </GlassCard>

        {/* Order info */}
        <GlassCard className="p-5">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Order Details</div>
          {[['Order ID', ORDER_ID], ['Rental Start', 'Jun 20, 2026'], ['Return By', 'Jun 27, 2026'], ['Payment', 'Credit Card'], ['Delivery', 'Bengaluru, 560038']].map(([k,v]) => (
            <div key={k} className="flex justify-between text-[10.5px] mb-1.5">
              <span className="text-gray-400">{k}</span>
              <span className="font-semibold text-gray-800">{v}</span>
            </div>
          ))}
        </GlassCard>
      </div>

      {/* Tracking */}
      <GlassCard className="p-5 mb-5">
        <div className="text-xs font-bold text-gray-900 mb-4">Delivery Tracking</div>
        <div className="flex items-start gap-0">
          {TRACKING.map((t, i) => (
            <div key={t.label} className="flex-1 flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 ${
                t.done ? 'bg-green-500' : t.active ? 'bg-brand ring-4 ring-brand/20' : 'bg-gray-200'
              }`}>
                <i className={`ti ${t.icon} ${t.done || t.active ? 'text-white' : 'text-gray-400'} text-sm`} />
              </div>
              {i < TRACKING.length - 1 && (
                <div className={`absolute h-0.5 w-[calc(100%/5-36px)] mt-4 ml-[calc(100%/5)] ${t.done ? 'bg-green-400' : 'bg-gray-200'}`} />
              )}
              <div className={`text-[9px] font-semibold text-center ${t.done ? 'text-green-600' : t.active ? 'text-brand' : 'text-gray-400'}`}>
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Actions */}
      <div className="flex gap-3">
        <Link to="/account" className="btn-secondary flex-1 text-center">View My Account</Link>
        <Link to="/browse" className="btn-primary flex-1 text-center">Continue Browsing</Link>
      </div>
    </div>
  )
}
