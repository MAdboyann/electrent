import GlassCard from '../components/GlassCard'

const WAIVERS = [
  {
    name: 'Basic Coverage',
    price: 'Free',
    sub: 'included',
    recommended: false,
    features: [
      { ok: true,  text: 'Normal wear covered' },
      { ok: true,  text: 'Manufacturer defects covered' },
      { ok: false, text: 'Accidental damage not covered' },
      { ok: false, text: 'Theft not covered' },
    ],
  },
  {
    name: 'Standard Waiver',
    price: '₹99',
    sub: 'per day',
    recommended: true,
    features: [
      { ok: true,  text: 'Normal wear covered' },
      { ok: true,  text: 'Accidental damage up to ₹10,000' },
      { ok: true,  text: 'Single liquid spill covered' },
      { ok: false, text: 'Theft not covered' },
    ],
  },
  {
    name: 'Premium Waiver',
    price: '₹199',
    sub: 'per day',
    recommended: false,
    features: [
      { ok: true, text: 'All Standard benefits' },
      { ok: true, text: 'Full accidental damage (no cap)' },
      { ok: true, text: 'Theft covered (FIR required)' },
      { ok: true, text: 'Priority replacement within 4 hours' },
    ],
  },
]

const FEES = [
  { type: 'Minor Scratch',      desc: 'Surface cosmetic damage, no function impact',       fee: '₹500 to ₹2,000'   },
  { type: 'Screen Crack',       desc: 'Display glass broken, still functional',             fee: '₹3,000 to ₹8,000'  },
  { type: 'Liquid Damage',      desc: 'Water or liquid contact causing malfunction',        fee: '₹5,000 to ₹15,000' },
  { type: 'Component Failure',  desc: 'Internal damage from misuse or impact',              fee: '₹3,000 to ₹12,000' },
  { type: 'Total Loss',         desc: 'Item destroyed or stolen without waiver',            fee: 'Full replacement cost' },
]

const CLAIMS = [
  { num: 1, title: 'Report Within 24 Hours', desc: 'Contact us via app, WhatsApp, or email as soon as damage occurs.' },
  { num: 2, title: 'Submit Photos', desc: 'Upload clear photos of the damaged item and any context images.' },
  { num: 3, title: 'Assessment', desc: 'Our team reviews the claim within 1 business day and confirms the fee.' },
  { num: 4, title: 'Resolution', desc: 'Fee deducted from deposit or charged to card. Replacement dispatched if needed.' },
]

export default function DamagePolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="eyebrow mb-3"><i className="ti ti-shield" /> Protection</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Damage Policy</h1>
      <p className="text-sm text-gray-500 mb-7 leading-relaxed">We keep things fair and transparent. Here is exactly how damage coverage works and what you pay if something goes wrong.</p>

      {/* Waivers */}
      <div className="text-base font-bold text-gray-900 mb-3">Choose Your Waiver</div>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {WAIVERS.map(w => (
          <div
            key={w.name}
            className={`glass rounded-card p-5 relative ${w.recommended ? 'ring-2 ring-brand/30' : ''}`}
          >
            {w.recommended && (
              <span className="absolute top-3 right-3 bg-brand text-white text-[8px] font-bold px-2 py-0.5 rounded-full">
                Recommended
              </span>
            )}
            <div className="text-xs font-bold text-gray-900 mb-1">{w.name}</div>
            <div className="text-xl font-bold text-brand mb-1">
              {w.price} <span className="text-[10px] text-gray-400 font-normal">{w.sub}</span>
            </div>
            <ul className="flex flex-col gap-2 mt-3">
              {w.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-[10.5px] text-gray-600">
                  <i className={`ti ${f.ok ? 'ti-check text-green-500' : 'ti-x text-red-400'} text-sm`} />
                  {f.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Fee table */}
      <div className="text-base font-bold text-gray-900 mb-3">Standard Damage Fees (No Waiver)</div>
      <GlassCard className="overflow-hidden mb-8">
        <table className="w-full">
          <thead>
            <tr className="border-b border-black/6 bg-brand/3">
              <th className="text-left p-3 text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">Damage Type</th>
              <th className="text-left p-3 text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">Description</th>
              <th className="text-left p-3 text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">Estimated Fee</th>
            </tr>
          </thead>
          <tbody>
            {FEES.map(f => (
              <tr key={f.type} className="border-b border-black/5 hover:bg-brand/2 transition-colors last:border-none">
                <td className="p-3 text-xs font-bold text-gray-800">{f.type}</td>
                <td className="p-3 text-xs text-gray-500">{f.desc}</td>
                <td className="p-3 text-xs font-bold text-brand">{f.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      {/* Covered / Not covered */}
      <div className="text-base font-bold text-gray-900 mb-3">What Is Covered</div>
      <div className="grid grid-cols-2 gap-3 mb-8">
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-green-700 mb-3">
            <i className="ti ti-circle-check" /> Covered (All Plans)
          </div>
          <ul className="flex flex-col gap-2">
            {['Normal wear from regular use', 'Pre-existing defects (reported at delivery)', 'Manufacturer faults and hardware failures', 'Damage during ElectRent-handled transit'].map(t => (
              <li key={t} className="flex items-center gap-2 text-[10.5px] text-gray-600">
                <i className="ti ti-check text-green-500 text-sm" /> {t}
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-red-600 mb-3">
            <i className="ti ti-circle-x" /> Not Covered (Basic Plan)
          </div>
          <ul className="flex flex-col gap-2">
            {['Accidental drops or impact damage', 'Liquid spills or submersion', 'Theft or loss by renter', 'Misuse or intentional damage'].map(t => (
              <li key={t} className="flex items-center gap-2 text-[10.5px] text-gray-600">
                <i className="ti ti-x text-red-400 text-sm" /> {t}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      {/* Claims process */}
      <div className="text-base font-bold text-gray-900 mb-3">How to File a Claim</div>
      <div className="grid grid-cols-4 gap-3">
        {CLAIMS.map(c => (
          <GlassCard key={c.num} className="p-4 text-center">
            <div className="w-7 h-7 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">{c.num}</div>
            <div className="text-[10.5px] font-bold text-gray-900 mb-1">{c.title}</div>
            <div className="text-[9.5px] text-gray-400 leading-relaxed">{c.desc}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
