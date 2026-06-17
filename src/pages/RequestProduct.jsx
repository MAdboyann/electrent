import { useState } from 'react'
import GlassCard from '../components/GlassCard'

const CATEGORIES = ['Appliances', 'Televisions', 'Audio', 'Cameras', 'Power Tools', 'Computing', 'Gaming', 'Other']
const PRIORITIES = [
  { val: 'low',    label: 'Low',    desc: 'Within 2 weeks', color: 'text-gray-500' },
  { val: 'medium', label: 'Medium', desc: 'Within 3 days',  color: 'text-amber-600' },
  { val: 'high',   label: 'High',   desc: 'Within 24 hours', color: 'text-orange-500' },
  { val: 'urgent', label: 'Urgent', desc: 'Today',           color: 'text-red-500' },
]
const STEPS = ['Product Info', 'Requirements', 'Contact']

export default function RequestProduct() {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('')
  const reqId = `PR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`

  const next = () => setStep(s => Math.min(s + 1, 2))
  const back = () => setStep(s => Math.max(s - 1, 0))
  const submit = (e) => { e.preventDefault(); setDone(true) }

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div
          className="w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg,#0F2D5C,#1E4A8C)', boxShadow: '0 8px 24px rgba(15,45,92,0.3)' }}
        >
          <i className="ti ti-check text-white text-3xl" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Request Submitted!</h2>
        <p className="text-sm text-gray-500 mb-1">Your request ID is:</p>
        <div className="text-lg font-bold text-brand mb-5">{reqId}</div>
        <p className="text-xs text-gray-400 mb-8">Our team will review your request and get back to you within 24 hours. We'll notify you by email once we have a match.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => { setDone(false); setStep(0) }} className="btn-secondary px-6">Submit Another</button>
          <a href="/browse" className="btn-primary px-6">Continue Browsing</a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="eyebrow mb-3"><i className="ti ti-plus" /> Request</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Request a Product</h1>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed">Can't find what you're looking for? Submit a request and our team will source it for you.</p>

      {/* Step bar */}
      <div className="flex items-center gap-2 mb-7">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              i < step ? 'bg-green-500 text-white' : i === step ? 'bg-brand text-white' : 'bg-black/10 text-gray-400'
            }`}>
              {i < step ? <i className="ti ti-check text-sm" /> : i + 1}
            </div>
            <span className={`text-xs font-semibold ${i === step ? 'text-brand' : 'text-gray-400'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="w-10 h-px bg-black/10" />}
          </div>
        ))}
      </div>

      {/* Step 0: Product Info */}
      {step === 0 && (
        <GlassCard className="p-6">
          <div className="text-sm font-bold text-gray-900 mb-4">Product Details</div>
          <div className="mb-3">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Category</label>
            <select className="input" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">Select a category</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="mb-3">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Product Name</label>
            <input className="input" placeholder="e.g. Sony 65 inch OLED TV" />
          </div>
          <div className="mb-3">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Brand (optional)</label>
            <input className="input" placeholder="e.g. Sony" />
          </div>
          <div className="mb-5">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Description</label>
            <textarea className="input resize-none" rows={3} placeholder="Describe what you need, any specific features or model numbers..." />
          </div>
          <button onClick={next} className="btn-primary w-full">Continue to Requirements</button>
        </GlassCard>
      )}

      {/* Step 1: Requirements */}
      {step === 1 && (
        <GlassCard className="p-6">
          <div className="text-sm font-bold text-gray-900 mb-4">Rental Requirements</div>
          <div className="mb-3">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Budget (per day)</label>
            <div className="flex gap-3">
              <input className="input flex-1" placeholder="Min ₹" type="number" />
              <input className="input flex-1" placeholder="Max ₹" type="number" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Quantity</label>
              <input className="input" type="number" defaultValue={1} min={1} />
            </div>
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Condition</label>
              <select className="input">
                <option>Any condition</option>
                <option>Like new only</option>
                <option>Good or better</option>
              </select>
            </div>
          </div>
          <div className="mb-5">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Delivery Location</label>
            <input className="input" placeholder="e.g. Indiranagar, Bengaluru" />
          </div>
          <div className="flex gap-3">
            <button onClick={back} className="btn-secondary flex-1">Back</button>
            <button onClick={next} className="btn-primary flex-1">Continue to Contact</button>
          </div>
        </GlassCard>
      )}

      {/* Step 2: Contact */}
      {step === 2 && (
        <GlassCard className="p-6">
          <div className="text-sm font-bold text-gray-900 mb-4">Contact Information</div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Full Name</label>
              <input className="input" placeholder="Arjun Sharma" />
            </div>
            <div>
              <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Email</label>
              <input className="input" type="email" placeholder="arjun@email.com" />
            </div>
          </div>
          <div className="mb-4">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Priority Level</label>
            <div className="grid grid-cols-2 gap-2">
              {PRIORITIES.map(p => (
                <button
                  key={p.val}
                  type="button"
                  onClick={() => setPriority(p.val)}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    priority === p.val ? 'border-brand bg-brand/5' : 'border-black/10 hover:border-brand/30'
                  }`}
                >
                  <div className={`text-[10.5px] font-bold mb-0.5 ${priority === p.val ? 'text-brand' : p.color}`}>{p.label}</div>
                  <div className="text-[9px] text-gray-400">{p.desc}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="mb-5">
            <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Additional Notes (optional)</label>
            <textarea className="input resize-none" rows={3} placeholder="Any other details that might help us find the right product..." />
          </div>
          <div className="flex gap-3">
            <button onClick={back} className="btn-secondary flex-1">Back</button>
            <button onClick={submit} className="btn-primary flex-1">Submit Request</button>
          </div>
        </GlassCard>
      )}
    </div>
  )
}
