import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

const LINKS = [
  { to: '/',           label: 'Home'       },
  { to: '/browse',     label: 'Browse'     },
  { to: '/cart',       label: 'Cart'       },
  { to: '/account',    label: 'Account'    },
  { to: '/membership', label: 'Membership' },
  { to: '/about',      label: 'About'      },
  { to: '/faq',        label: 'FAQ'        },
  { to: '/contact',    label: 'Contact'    },
  { to: '/request',    label: 'Request'    },
]

export default function Navbar() {
  const location = useLocation()
  const count = useCartStore(s => s.items.length)

  return (
    <nav
      style={{
        height: 48,
        background: 'rgba(255,255,255,0.93)',
        borderBottom: '0.5px solid rgba(0,0,0,0.06)',
        boxShadow: '0 1px 10px rgba(0,0,0,0.04)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
      className="flex items-center justify-between px-5"
    >
      <Link to="/" className="font-inter font-bold text-[13px] text-gray-900 no-underline">
        Elect<span className="text-brand">Rent</span>
      </Link>

      <div className="flex items-center gap-[14px] flex-1 justify-center">
        {LINKS.map(({ to, label }) => {
          const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
          return (
            <Link
              key={to}
              to={to}
              className={`nav-link ${active ? 'active' : ''}`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {label}
            </Link>
          )
        })}
      </div>

      <div className="flex items-center gap-2">
        {count > 0 && (
          <Link to="/cart" className="relative">
            <i className="ti ti-shopping-cart text-brand text-lg" />
            <span className="absolute -top-1 -right-1 bg-brand text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {count}
            </span>
          </Link>
        )}
        <Link
          to="/login"
          style={{
            fontFamily: 'Inter, sans-serif',
            background: '#111',
            color: '#fff',
            borderRadius: 7,
            padding: '5px 11px',
            fontSize: 11,
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Sign In
        </Link>
      </div>
    </nav>
  )
}
