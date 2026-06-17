import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],

  addItem: (product, period, startDate, endDate) => {
    const existing = get().items.find(i => i.id === product.id)
    if (existing) {
      set(s => ({
        items: s.items.map(i =>
          i.id === product.id ? { ...i, period, startDate, endDate } : i
        ),
      }))
    } else {
      set(s => ({ items: [...s.items, { ...product, period, startDate, endDate, qty: 1 }] }))
    }
  },

  removeItem: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),

  updatePeriod: (id, period) =>
    set(s => ({ items: s.items.map(i => (i.id === id ? { ...i, period } : i)) })),

  clearCart: () => set({ items: [] }),

  get total() {
    return get().items.reduce((sum, item) => {
      const days = item.period === 'Day' ? 1 : item.period === 'Week' ? 7 : 30
      return sum + item.pricePerDay * days
    }, 0)
  },

  get count() {
    return get().items.length
  },
}))
