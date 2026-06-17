import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/userStore'
import GlassCard from '../components/GlassCard'

export default function Login() {
  const [tab, setTab] = useState(0) // 0=signin, 1=signup
  const [showPass, setShowPass] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [authMethod, setAuthMethod] = useState('email') // email | phone
  const login = useUserStore(s => s.login)
  const navigate = useNavigate()

  const handleSignIn = (e) => {
    e.preventDefault()
    login({ name: 'Arjun Sharma', email: 'arjun@email.com' })
    navigate('/account')
  }

  return (
    <div className="min-h-[calc(100vh-48px)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
            Elect<span className="text-brand">Rent</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">Your premium electronics rental platform</p>
        </div>

        <GlassCard className="p-6">
          {/* Tabs */}
          <div className="flex rounded-xl overflow-hidden border border-black/10 mb-5">
            {['Sign In', 'Create Account'].map((t, i) => (
              <button
                key={t}
                onClick={() => setTab(i)}
                className={`flex-1 py-2.5 text-xs font-bold transition-colors ${
                  tab === i ? 'bg-brand text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Auth method toggle */}
          <div className="flex gap-2 mb-5">
            {['email', 'phone'].map(m => (
              <button
                key={m}
                onClick={() => { setAuthMethod(m); setOtpSent(false) }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                  authMethod === m ? 'border-brand bg-brand/5 text-brand' : 'border-black/10 text-gray-500'
                }`}
              >
                <i className={`ti ${m === 'email' ? 'ti-mail' : 'ti-device-mobile'} text-sm`} />
                {m === 'email' ? 'Email' : 'Phone'}
              </button>
            ))}
          </div>

          {/* Social buttons */}
          <button className="w-full flex items-center justify-center gap-2 py-2.5 border border-black/10 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors mb-3">
            <i className="ti ti-brand-google text-red-500" /> Continue with Google
          </button>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-black/5" />
            <span className="text-[10px] text-gray-400 font-medium">or</span>
            <div className="flex-1 h-px bg-black/5" />
          </div>

          {/* Email flow */}
          {authMethod === 'email' && (
            <form onSubmit={handleSignIn}>
              {tab === 1 && (
                <div className="mb-3">
                  <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Full Name</label>
                  <input className="input" placeholder="Arjun Sharma" required />
                </div>
              )}
              <div className="mb-3">
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Email Address</label>
                <input className="input" type="email" placeholder="arjun@email.com" required />
              </div>
              <div className="mb-4 relative">
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Password</label>
                <input className="input pr-10" type={showPass ? 'text' : 'password'} placeholder="••••••••" required />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-8 text-gray-400 hover:text-gray-600"
                >
                  <i className={`ti ${showPass ? 'ti-eye-off' : 'ti-eye'} text-sm`} />
                </button>
              </div>
              {tab === 0 && (
                <div className="text-right mb-4">
                  <button type="button" className="text-[10px] text-brand font-semibold">Forgot password?</button>
                </div>
              )}
              <button type="submit" className="btn-primary w-full">
                {tab === 0 ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          )}

          {/* Phone flow */}
          {authMethod === 'phone' && (
            <div>
              <div className="mb-3">
                <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="flex items-center gap-1 px-3 border border-black/10 rounded-xl bg-white/80 text-xs font-semibold text-gray-600 whitespace-nowrap">
                    +91
                  </div>
                  <input className="input flex-1" placeholder="98765 43210" />
                </div>
              </div>
              {!otpSent ? (
                <button onClick={() => setOtpSent(true)} className="btn-primary w-full">Send OTP</button>
              ) : (
                <div>
                  <div className="mb-3">
                    <label className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Enter OTP</label>
                    <div className="flex gap-2">
                      {[...Array(6)].map((_, i) => (
                        <input key={i} maxLength={1} className="input text-center w-10 px-2 font-bold text-lg" />
                      ))}
                    </div>
                  </div>
                  <button onClick={handleSignIn} className="btn-primary w-full">Verify and Sign In</button>
                  <button onClick={() => setOtpSent(false)} className="text-[10px] text-brand font-semibold mt-2 block mx-auto">Resend OTP</button>
                </div>
              )}
            </div>
          )}
        </GlassCard>

        <div className="text-center mt-4 text-[10px] text-gray-400">
          {tab === 0 ? (
            <>Don't have an account? <button onClick={() => setTab(1)} className="text-brand font-bold">Create one free</button></>
          ) : (
            <>Already have an account? <button onClick={() => setTab(0)} className="text-brand font-bold">Sign in</button></>
          )}
        </div>
      </div>
    </div>
  )
}
