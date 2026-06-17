import { useState, useRef } from 'react'

const FEATURES = [
  { label: 'Delivery fee',     free: '₹99/order', pro: 'Free',      biz: 'Free'      },
  { label: 'Rental discount',  free: false,        pro: '10%',       biz: '20%'       },
  { label: 'Damage waiver',    free: 'Basic',      pro: 'Standard',  biz: 'Premium'   },
  { label: 'Priority support', free: false,        pro: true,        biz: true        },
  { label: 'Early access',     free: false,        pro: true,        biz: true        },
  { label: 'Team members',     free: '1',          pro: '1',         biz: 'Up to 10'  },
  { label: 'Account manager',  free: false,        pro: false,       biz: true        },
]

const PERKS = [
  { icon: 'ti-truck-delivery', name: 'Free Delivery',   desc: 'Zero delivery fee on every order, always.' },
  { icon: 'ti-discount-2',     name: '10% Off Rentals', desc: 'Auto-applied at checkout on all products.' },
  { icon: 'ti-shield-check',   name: 'Waiver Included', desc: 'Standard waiver (₹99/day value) included.' },
  { icon: 'ti-bolt',           name: 'Early Access',    desc: 'Book new products before public listing.'  },
]

const FAQS = [
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel from your Account settings at any time. Annual plans are refunded on a pro-rated basis for unused months.' },
  { q: 'Does the discount stack with sale prices?', a: 'Yes, Pro discounts apply on top of any ongoing sale pricing. Combined discount is capped at 30% per order.' },
  { q: 'What happens to active rentals if I cancel?', a: 'Active rentals continue uninterrupted. Benefits stop applying to new orders after cancellation date.' },
]

function PlanCard({ type, annual }) {
  const cardRef = useRef(null)
  const glowRef = useRef(null)

  const onMouseMove = (e) => {
    const r = cardRef.current.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    glowRef.current.style.background = `radial-gradient(260px circle at ${x}px ${y}px, rgba(255,255,255,0.3), transparent 70%)`
    glowRef.current.style.opacity = '1'
  }
  const onMouseLeave = () => { glowRef.current.style.opacity = '0' }

  const C = {
    free: {
      card: 'rgba(255,255,255,0.72)',
      border: '1px solid rgba(0,0,0,0.08)',
      shadow: '0 4px 20px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.95)',
      iconBg: '#f3f4f6', iconColor: '#888',
      icon: 'ti-user',
      nameCls: { color: '#444', fontSize: 14, fontWeight: 700, marginBottom: 3 },
      tagline: 'Standard access for casual renters.',
      orig: '',
      price: '₹0', priceCls: { color: '#555' },
      sub: 'forever free',
      tick: '#aaa', cross: '#ccc',
      feats: ['Browse all products', 'Standard delivery (₹99/order)', 'Basic damage coverage'],
      locked: ['Free delivery', 'Member discounts', 'Priority support'],
      btn: { background: '#f3f4f6', color: '#888', border: '1px solid #e5e7eb' },
      btnLabel: 'Current Plan',
      sweep: 'rgba(0,0,0,0.04)',
    },
    pro: {
      card: 'linear-gradient(145deg, #FFF8DC 0%, #F5D060 55%, #C8920A 100%)',
      border: '1.5px solid rgba(184,134,11,0.4)',
      shadow: '0 8px 32px rgba(184,134,11,0.22), inset 0 1px 0 rgba(255,255,255,0.6)',
      iconBg: 'rgba(255,255,255,0.45)', iconColor: '#7a5200',
      icon: 'ti-crown',
      nameCls: { color: '#4a3000', fontSize: 14, fontWeight: 700, marginBottom: 3 },
      tagline: 'Best value for regular renters.',
      orig: annual ? '₹999 / mo' : '',
      price: annual ? '₹749' : '₹999',
      priceCls: { color: '#3d2600', fontWeight: 700 },
      sub: annual ? 'per month, billed annually' : 'per month',
      tick: '#7a5200', cross: 'rgba(100,60,0,0.3)',
      feats: ['Everything in Free', 'Free delivery on every order', '10% off all rentals', 'Standard Waiver included', 'Priority support', 'Early product access'],
      locked: [],
      btn: { background: 'rgba(255,255,255,0.55)', color: '#4a3000', border: '1.5px solid rgba(255,255,255,0.7)', fontWeight: 700 },
      btnLabel: 'Get Pro',
      sweep: 'rgba(255,255,255,0.18)',
      featured: true,
    },
    biz: {
      card: 'linear-gradient(145deg, #FFFBF0 0%, #FFE88A 50%, #D4A017 100%)',
      border: '1px solid rgba(180,140,10,0.3)',
      shadow: '0 6px 24px rgba(180,140,10,0.14), inset 0 1px 0 rgba(255,255,255,0.5)',
      iconBg: 'rgba(255,255,255,0.45)', iconColor: '#6b4800',
      icon: 'ti-building',
      nameCls: { color: '#3d2900', fontSize: 14, fontWeight: 700, marginBottom: 3 },
      tagline: 'For teams with recurring rental needs.',
      orig: annual ? '₹2,999 / mo' : '',
      price: annual ? '₹2,249' : '₹2,999',
      priceCls: { color: '#3d2600', fontWeight: 700 },
      sub: annual ? 'per month, billed annually' : 'per month',
      tick: '#6b4800', cross: 'rgba(100,60,0,0.25)',
      feats: ['Everything in Pro', 'Up to 10 team members', '20% off all rentals', 'Premium Waiver included', 'Same-day delivery guaranteed', 'Dedicated account manager'],
      locked: [],
      btn: { background: 'rgba(255,255,255,0.45)', color: '#3d2900', border: '1.5px solid rgba(255,255,255,0.6)', fontWeight: 700 },
      btnLabel: 'Get Business',
      sweep: 'rgba(255,255,255,0.18)',
    },
  }[type]

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        background: C.card,
        border: C.border,
        boxShadow: C.shadow,
        borderRadius: 20,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 220ms cubic-bezier(0.34,1.56,0.64,1)',
        cursor: 'default',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
      onMouseLeave2={e => e.currentTarget.style.transform = 'none'}
    >
      {/* Sweep */}
      <div style={{
        position: 'absolute', top: '-100%', left: '-60%', width: '50%', height: '300%',
        background: `linear-gradient(105deg,transparent 40%,${C.sweep} 50%,transparent 60%)`,
        transform: 'skewX(-20deg)',
        animation: `sweep_${type} 4s ease-in-out infinite`,
        animationDelay: type === 'free' ? '0s' : type === 'pro' ? '0.8s' : '1.6s',
        pointerEvents: 'none',
      }} />

      {/* Mouse glow */}
      <div ref={glowRef} style={{ position: 'absolute', inset: 0, borderRadius: 20, pointerEvents: 'none', opacity: 0, transition: 'opacity 300ms' }} />

      {C.featured && (
        <div style={{
          position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)',
          background: 'linear-gradient(90deg,#B8860B,#F5D060,#B8860B)',
          color: '#3d2000', fontSize: 8.5, fontWeight: 800,
          padding: '3px 16px', borderRadius: '0 0 10px 10px', whiteSpace: 'nowrap', letterSpacing: '0.06em',
        }}>Most Popular</div>
      )}

      <div style={{ width: 40, height: 40, borderRadius: 11, background: C.iconBg, border: '1px solid rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
        <i className={`ti ${C.icon}`} style={{ fontSize: 18, color: C.iconColor }} />
      </div>

      <div style={C.nameCls}>{type === 'free' ? 'Free' : type === 'pro' ? 'Pro' : 'Business'}</div>
      <div style={{ fontSize: 10, color: type === 'free' ? '#aaa' : 'rgba(80,50,0,0.6)', marginBottom: 16, lineHeight: 1.5 }}>{C.tagline}</div>

      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 11, textDecoration: 'line-through', color: type === 'free' ? 'transparent' : 'rgba(80,50,0,0.35)', minHeight: 16 }}>{C.orig || ' '}</div>
        <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1, ...C.priceCls }}>{C.price}</div>
        <div style={{ fontSize: 10, color: type === 'free' ? '#aaa' : 'rgba(80,50,0,0.5)', marginTop: 3 }}>{C.sub}</div>
      </div>

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {C.feats.map(f => (
          <li key={f} style={{ fontSize: 10.5, color: type === 'free' ? '#555' : 'rgba(60,35,0,0.85)', display: 'flex', alignItems: 'center', gap: 7 }}>
            <i className="ti ti-check" style={{ fontSize: 13, color: C.tick, flexShrink: 0 }} />{f}
          </li>
        ))}
        {C.locked.map(f => (
          <li key={f} style={{ fontSize: 10.5, color: '#bbb', display: 'flex', alignItems: 'center', gap: 7 }}>
            <i className="ti ti-x" style={{ fontSize: 13, color: '#ddd', flexShrink: 0 }} />{f}
          </li>
        ))}
      </ul>

      <button style={{
        width: '100%', padding: 11, borderRadius: 12, fontSize: 12,
        fontFamily: 'DM Sans, sans-serif', cursor: 'pointer', ...C.btn,
        backdropFilter: 'blur(8px)',
      }}>
        {C.btnLabel}
      </button>
    </div>
  )
}

export default function Membership() {
  const [annual, setAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState(0)

  const Cell = ({ val, isGold }) => {
    if (val === true)  return <i className="ti ti-check" style={{ color: isGold ? '#B8860B' : '#22c55e', fontSize: 14 }} />
    if (val === false) return <i className="ti ti-x"     style={{ color: '#d1d5db', fontSize: 14 }} />
    return <span style={{ color: isGold ? '#7a5200' : undefined }}>{val}</span>
  }

  return (
    <div style={{ background: '#f3f4f6', minHeight: '100vh', paddingBottom: 60 }}>
      <style>{`
        @keyframes sweep_free { 0%{left:-60%} 60%,100%{left:160%} }
        @keyframes sweep_pro  { 0%{left:-60%} 60%,100%{left:160%} }
        @keyframes sweep_biz  { 0%{left:-60%} 60%,100%{left:160%} }
      `}</style>

      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '44px 20px 28px', background: 'linear-gradient(180deg,rgba(212,175,55,0.07) 0%,transparent 100%)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(184,134,11,0.1)', color: '#7a5200', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: 20, padding: '4px 13px', border: '1px solid rgba(184,134,11,0.2)', marginBottom: 14 }}>
          <i className="ti ti-crown" /> ElectRent Premium
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#111', lineHeight: 1.25, marginBottom: 10 }}>
          Rent more.<br />
          <span style={{ background: 'linear-gradient(135deg,#B8860B,#D4AF37,#B8860B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Pay less. Every time.
          </span>
        </h1>
        <p style={{ fontSize: 12.5, color: '#888', maxWidth: 420, margin: '0 auto 24px', lineHeight: 1.8 }}>
          Unlock free delivery, exclusive member discounts, priority support, and early access to every new product we list.
        </p>
      </div>

      {/* Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 32 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: !annual ? '#7a5200' : '#aaa' }}>Monthly</span>
        <div onClick={() => setAnnual(v => !v)} style={{ width: 40, height: 21, background: annual ? 'rgba(184,134,11,0.2)' : '#e5e7eb', border: `1px solid ${annual ? 'rgba(184,134,11,0.35)' : '#d1d5db'}`, borderRadius: 11, position: 'relative', cursor: 'pointer', transition: 'all 200ms' }}>
          <div style={{ width: 15, height: 15, background: annual ? 'linear-gradient(135deg,#B8860B,#F5D060)' : '#aaa', borderRadius: '50%', position: 'absolute', top: 2, left: 2, transition: 'transform 200ms', transform: annual ? 'translateX(19px)' : 'none', boxShadow: annual ? '0 0 6px rgba(184,134,11,0.5)' : 'none' }} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: annual ? '#7a5200' : '#aaa' }}>
          Annual&nbsp;
          <span style={{ background: 'rgba(184,134,11,0.1)', color: '#7a5200', border: '1px solid rgba(184,134,11,0.25)', fontSize: 8.5, fontWeight: 700, padding: '2px 7px', borderRadius: 10 }}>Save 25%</span>
        </span>
      </div>

      {/* Plans */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, maxWidth: 860, margin: '0 auto 40px', padding: '0 20px' }}>
        {['free','pro','biz'].map(t => <PlanCard key={t} type={t} annual={annual} />)}
      </div>

      {/* Perks */}
      <div style={{ maxWidth: 860, margin: '0 auto 36px', padding: '0 20px' }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#111', textAlign: 'center', marginBottom: 4 }}>What Pro unlocks</div>
        <div style={{ fontSize: 12, color: '#888', textAlign: 'center', marginBottom: 18 }}>Every perk designed to make renting faster, cheaper, and worry-free.</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
          {PERKS.map(p => (
            <div key={p.name} style={{ background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.88)', borderRadius: 14, boxShadow: '0 3px 12px rgba(0,0,0,0.05)', padding: 16, textAlign: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(184,134,11,0.1)', border: '1px solid rgba(184,134,11,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                <i className={`ti ${p.icon}`} style={{ fontSize: 17, color: '#B8860B' }} />
              </div>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#111', marginBottom: 3 }}>{p.name}</div>
              <div style={{ fontSize: 9.5, color: '#888', lineHeight: 1.6 }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Compare */}
      <div style={{ maxWidth: 860, margin: '0 auto 36px', padding: '0 20px' }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#111', textAlign: 'center', marginBottom: 4 }}>Compare plans</div>
        <div style={{ fontSize: 12, color: '#888', textAlign: 'center', marginBottom: 18 }}>Everything side by side.</div>
        <div style={{ background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.88)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)', background: 'rgba(184,134,11,0.04)' }}>
                {['Feature','Free','Pro','Business'].map((h,i) => (
                  <th key={h} style={{ padding: '10px 14px', fontSize: 10, fontWeight: 700, color: i === 2 ? '#7a5200' : '#aaa', letterSpacing: '0.08em', textTransform: 'uppercase', textAlign: i === 0 ? 'left' : 'center' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURES.map(f => (
                <tr key={f.label} style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: '#555' }}>{f.label}</td>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: '#888', textAlign: 'center' }}><Cell val={f.free} /></td>
                  <td style={{ padding: '10px 14px', fontSize: 11, textAlign: 'center', background: 'rgba(212,175,55,0.04)' }}><Cell val={f.pro} isGold /></td>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: '#555', textAlign: 'center' }}><Cell val={f.biz} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#111', textAlign: 'center', marginBottom: 4 }}>Common questions</div>
        <div style={{ fontSize: 12, color: '#888', textAlign: 'center', marginBottom: 18 }}>Everything you need to know about membership.</div>
        {FAQS.map((f, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: `1px solid ${openFaq === i ? 'rgba(184,134,11,0.3)' : 'rgba(255,255,255,0.88)'}`, borderRadius: 12, marginBottom: 7, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 16px', background: 'none', border: 'none', fontSize: 12, fontWeight: 600, color: '#111', fontFamily: 'DM Sans, sans-serif', cursor: 'pointer', gap: 10, textAlign: 'left' }}>
              {f.q}
              <i className="ti ti-chevron-down" style={{ fontSize: 14, color: openFaq === i ? '#B8860B' : '#aaa', transition: 'transform 260ms', transform: openFaq === i ? 'rotate(180deg)' : 'none', flexShrink: 0 }} />
            </button>
            {openFaq === i && (
              <p style={{ padding: '0 16px 13px', fontSize: 11, color: '#666', lineHeight: 1.75, borderTop: '1px solid rgba(0,0,0,0.05)' }}>{f.a}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
