import { useState, useMemo } from 'react'
import { PRODUCTS, CATEGORIES } from '../data/products'
import ProductCard from '../components/ProductCard'
import GlassCard from '../components/GlassCard'

const BRANDS = ['Samsung', 'Sony', 'LG', 'Apple', 'Bosch', 'Dyson']

const PRICE_PILLS = [
  { label: 'Under ₹500',          min: 0,    max: 500  },
  { label: '₹500 to ₹1,500',      min: 500,  max: 1500 },
  { label: '₹1,500 to ₹3,000',    min: 1500, max: 3000 },
  { label: '₹3,000 to ₹5,000',    min: 3000, max: 5000 },
  { label: 'Above ₹5,000',        min: 5000, max: 99999 },
]

export default function Browse() {
  const [selectedCat, setSelectedCat] = useState('All Products')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(5000)
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState('popular')
  const [view, setView] = useState('grid')

  const toggleBrand = (b) =>
    setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b])

  const applyPill = (pill) => { setMinPrice(pill.min); setMaxPrice(pill.max) }

  const filtered = useMemo(() => {
    let res = PRODUCTS.filter(p => {
      if (selectedCat !== 'All Products' && p.category !== selectedCat) return false
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false
      if (p.pricePerDay < minPrice || p.pricePerDay > maxPrice) return false
      if (p.rating < minRating) return false
      return true
    })
    if (sort === 'price-asc')  res = [...res].sort((a, b) => a.pricePerDay - b.pricePerDay)
    if (sort === 'price-desc') res = [...res].sort((a, b) => b.pricePerDay - a.pricePerDay)
    if (sort === 'rating')     res = [...res].sort((a, b) => b.rating - a.rating)
    return res
  }, [selectedCat, selectedBrands, minPrice, maxPrice, minRating, sort])

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 flex gap-4">
      {/* Sidebar */}
      <aside className="w-52 flex-shrink-0 flex flex-col gap-3">
        {/* Category */}
        <GlassCard className="p-3">
          <div className="text-[9.5px] font-bold text-gray-400 tracking-widest uppercase mb-2">Category</div>
          {CATEGORIES.map(c => (
            <button
              key={c.name}
              onClick={() => setSelectedCat(c.name)}
              className={`w-full text-left text-[10.5px] px-2 py-1.5 rounded-lg flex items-center justify-between transition-colors ${
                selectedCat === c.name
                  ? 'bg-brand/10 text-brand font-bold'
                  : 'text-gray-600 hover:bg-brand/5 hover:text-brand'
              }`}
            >
              {c.name}
              <span className="text-[9px] text-gray-400">{c.count}</span>
            </button>
          ))}
        </GlassCard>

        {/* Price */}
        <GlassCard className="p-3">
          <div className="text-[9.5px] font-bold text-gray-400 tracking-widest uppercase mb-2">Price Per Day</div>
          <div className="flex justify-between text-[9.5px] text-gray-500 mb-1">
            <span>₹{minPrice.toLocaleString('en-IN')}</span>
            <span>₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range" min={0} max={5000} step={100} value={maxPrice}
            onChange={e => setMaxPrice(+e.target.value)}
            className="w-full accent-brand mb-2"
          />
          <div className="flex flex-wrap gap-1 mt-1">
            {PRICE_PILLS.map(pill => (
              <button
                key={pill.label}
                onClick={() => applyPill(pill)}
                className={`text-[9px] font-semibold px-2 py-1 rounded-md border transition-colors ${
                  minPrice === pill.min && maxPrice === pill.max
                    ? 'bg-brand text-white border-brand'
                    : 'border-black/10 text-gray-500 hover:border-brand hover:text-brand'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Brand */}
        <GlassCard className="p-3">
          <div className="text-[9.5px] font-bold text-gray-400 tracking-widest uppercase mb-2">Brand</div>
          <div className="flex flex-wrap gap-1">
            {BRANDS.map(b => (
              <button
                key={b}
                onClick={() => toggleBrand(b)}
                className={`text-[9.5px] font-semibold px-2 py-1 rounded-md border transition-colors ${
                  selectedBrands.includes(b)
                    ? 'bg-brand text-white border-brand'
                    : 'border-black/10 text-gray-500 hover:border-brand hover:text-brand'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Rating */}
        <GlassCard className="p-3">
          <div className="text-[9.5px] font-bold text-gray-400 tracking-widest uppercase mb-2">Min Rating</div>
          <div className="flex gap-2">
            {[4, 3].map(r => (
              <button
                key={r}
                onClick={() => setMinRating(r === minRating ? 0 : r)}
                className={`flex items-center gap-1 text-[9.5px] font-semibold px-2 py-1 rounded-md border transition-colors ${
                  minRating === r
                    ? 'bg-brand text-white border-brand'
                    : 'border-black/10 text-gray-500 hover:border-brand'
                }`}
              >
                <span className="text-amber-400">★</span> {r}+
              </button>
            ))}
          </div>
        </GlassCard>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col gap-3">
        {/* Sort bar */}
        <GlassCard className="p-3 flex items-center justify-between">
          <div className="text-[11px] font-semibold text-gray-700">{filtered.length} products</div>
          <div className="flex items-center gap-2">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="text-[10.5px] border border-black/10 rounded-lg px-2 py-1.5 bg-white/90 text-gray-700 outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <div className="flex gap-1">
              {['grid', 'list'].map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`p-1.5 rounded-lg border text-sm transition-colors ${
                    view === v ? 'bg-brand text-white border-brand' : 'border-black/10 text-gray-400 hover:text-brand'
                  }`}
                >
                  <i className={`ti ${v === 'grid' ? 'ti-layout-grid-2' : 'ti-layout-list'}`} />
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Active filters */}
        {(selectedBrands.length > 0 || selectedCat !== 'All Products') && (
          <div className="flex flex-wrap gap-2">
            {selectedCat !== 'All Products' && (
              <button
                onClick={() => setSelectedCat('All Products')}
                className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-brand bg-brand/8 border border-brand/15 px-2.5 py-1 rounded-md"
              >
                {selectedCat} <i className="ti ti-x text-xs" />
              </button>
            )}
            {selectedBrands.map(b => (
              <button
                key={b}
                onClick={() => toggleBrand(b)}
                className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-brand bg-brand/8 border border-brand/15 px-2.5 py-1 rounded-md"
              >
                {b} <i className="ti ti-x text-xs" />
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className={`grid gap-3 ${view === 'grid' ? 'grid-cols-3' : 'grid-cols-1'}`}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <GlassCard className="p-10 text-center">
            <i className="ti ti-search-off text-3xl text-gray-300 block mb-2" />
            <div className="text-sm font-semibold text-gray-500">No products match your filters.</div>
            <button onClick={() => { setSelectedCat('All Products'); setSelectedBrands([]); setMinPrice(0); setMaxPrice(5000) }}
              className="mt-3 text-brand text-xs font-bold">
              Clear filters
            </button>
          </GlassCard>
        )}
      </div>
    </div>
  )
}
