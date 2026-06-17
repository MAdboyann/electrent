import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

export default function ProductCard({ product }) {
  const addItem = useCartStore(s => s.addItem)

  const handleAdd = (e) => {
    e.preventDefault()
    const today = new Date()
    const end = new Date(today); end.setDate(today.getDate() + 1)
    addItem(product, 'Day',
      today.toISOString().split('T')[0],
      end.toISOString().split('T')[0]
    )
  }

  return (
    <Link to={`/item/${product.id}`} className="glass rounded-card overflow-hidden glass-hover block no-underline">
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover img-zoom"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-brand text-white text-[8px] font-bold px-2 py-0.5 rounded-md">
            {product.badge}
          </span>
        )}
        <button
          onClick={e => { e.preventDefault() }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
        >
          <i className="ti ti-heart text-sm" />
        </button>
      </div>

      {/* Body */}
      <div className="p-3">
        <div className="text-[8.5px] font-bold text-brand uppercase tracking-wider mb-0.5">
          {product.category}
        </div>
        <div className="text-[12px] font-bold text-gray-900 mb-1 leading-snug line-clamp-2">
          {product.name}
        </div>
        <div className="text-[9.5px] text-gray-500 mb-2">
          <span className="text-amber-400">★</span> {product.rating} ({product.reviews} reviews)
        </div>
        <div className="text-[18px] font-bold text-brand mb-2">
          ₹{product.pricePerDay.toLocaleString('en-IN')}
          <span className="text-[10px] text-gray-400 font-normal"> / day</span>
        </div>
        <button
          onClick={handleAdd}
          className="w-full py-2 bg-brand text-white text-[10.5px] font-bold rounded-xl hover:bg-brand-mid transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </Link>
  )
}
