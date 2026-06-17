import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import GlassCard from '../components/GlassCard'

const STEPS = ['Address', 'Payment', 'Review']
const PAYMENT_METHODS = [
  { id: 'card',       icon: 'ti-credit-card',    label: 'Credit / Debit Card' },
  { id: 'gpay',       icon: 'ti-brand-google',   label: 'Google Pay' },
  { id: 'netbanking', icon: 'ti-building-bank',  label: 'Net Banking' },
  { id: 'upi',        icon: 'ti-qrcode',         label: 'UPI' },
  { id: 'cod',        icon: 'ti-cash',            label: 'Cash on Delivery' },
]

export default function Checkout() {
  const [step, setStep] = useState(0)
  const [payment, setPayment] = useState('card')
  const { items, clearCart } = useCartStore()
  const navigate = useNavigate()

  const subtotal = items.reduce((s, i) => s + i.pricePerDay * (i.period === 'Week' ? 7 : i.period === 'Month' ? 30 : 1), 0)
  const total = subtotal + 99

  const handlePlaceOrder = () => {
    clearCart()
    navigate('/order-success')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold text-gray-900 mb-6">Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              i < step ? 'bg-green-500 text-white' : i === step ? 'bg-brand text-white' : 'bg-black/10 text-gray-400'
            }`}>
              {i < step ? <i className="ti ti-check text-sm" /> : i + 1}
            </div>
            <span className={`text-xs font-semibold ${i === step ? 'text-brand' : 'text-gray-400'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="w-12 h-px bg-black/10" />}
          </div>
        ))}
      </div>

      {/* Step 0: Address */}
      {step === 0 && (
        <GlassCard className="p-6">
          <div className="text-sm font-bold text-gray-900 mb-4">Delivery Address</div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">First Name</label>
              <input className="input" placeholder="Arjun" />
            </div>
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Last Name</label>
              <input className="input" placeholder="Sharma" />
            </div>
          </div>
          <div className="mb-3">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Address Line 1</label>
            <input className="input" placeholder="Flat 204, Brigade Gateway" />
          </div>
          <div className="mb-3">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Address Line 2 (optional)</label>
            <input className="input" placeholder="Landmark or building name" />
          </div>
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">City</label>
              <input className="input" placeholder="Bengaluru" />
            </div>
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">State</label>
              <input className="input" placeholder="Karnataka" />
            </div>
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Pincode</label>
              <input className="input" placeholder="560038" />
            </div>
          </div>
          <button onClick={() => setStep(1)} className="btn-primary w-full">Continue to Payment</button>
        </GlassCard>
      )}

      {/* Step 1: Payment */}
      {step === 1 && (
        <GlassCard className="p-6">
          <div className="text-sm font-bold text-gray-900 mb-4">Payment Method</div>
          <div className="flex flex-col gap-2 mb-5">
            {PAYMENT_METHODS.map(pm => (
              <button
                key={pm.id}
                onClick={() => setPayment(pm.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors ${
                  payment === pm.id ? 'border-brand bg-brand/5' : 'border-black/10 hover:border-brand/40'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${payment === pm.id ? 'bg-brand/10' : 'bg-gray-100'}`}>
                  <i className={`ti ${pm.icon} ${payment === pm.id ? 'text-brand' : 'text-gray-500'}`} />
                </div>
                <span className={`text-xs font-semibold ${payment === pm.id ? 'text-brand' : 'text-gray-700'}`}>{pm.label}</span>
                {payment === pm.id && <i className="ti ti-circle-check text-brand ml-auto" />}
              </button>
            ))}
          </div>
          {payment === 'card' && (
            <div className="bg-gray-50 rounded-xl p-4 mb-5">
              <div className="mb-2">
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Card Number</label>
                <input className="input" placeholder="1234 5678 9012 3456" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Expiry</label>
                  <input className="input" placeholder="MM / YY" />
                </div>
                <div>
                  <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">CVV</label>
                  <input className="input" placeholder="123" type="password" />
                </div>
              </div>
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={() => setStep(0)} className="btn-secondary flex-1">Back</button>
            <button onClick={() => setStep(2)} className="btn-primary flex-1">Review Order</button>
          </div>
        </GlassCard>
      )}

      {/* Step 2: Review */}
      {step === 2 && (
        <GlassCard className="p-6">
          <div className="text-sm font-bold text-gray-900 mb-4">Order Review</div>
          <div className="flex flex-col gap-2 mb-4">
            {items.map(item => {
              const days = item.period === 'Week' ? 7 : item.period === 'Month' ? 30 : 1
              return (
                <div key={item.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="text-xs font-bold text-gray-800">{item.name}</div>
                    <div className="text-[10px] text-gray-400">{days} day{days > 1 ? 's' : ''} rental</div>
                  </div>
                  <div className="text-sm font-bold text-brand">₹{(item.pricePerDay * days).toLocaleString('en-IN')}</div>
                </div>
              )
            })}
          </div>
          <div className="border-t border-black/5 pt-3 mb-5">
            <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Delivery</span><span>₹99</span></div>
            <div className="flex justify-between text-sm font-bold text-gray-900 mt-2"><span>Total</span><span className="text-brand">₹{total.toLocaleString('en-IN')}</span></div>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-gray-400 mb-4">
            <i className="ti ti-lock text-xs text-green-500" /> Secured by Stripe. Your payment details are encrypted.
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
            <button onClick={handlePlaceOrder} className="btn-primary flex-1">Place Order</button>
          </div>
        </GlassCard>
      )}
    </div>
  )
}
