import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface CartProduct {
  id: string
  name: string
  slug: string
  price: number
  stock: number
  imageUrl: string
}

export interface CartItem {
  product: CartProduct
  quantity: number
}

interface CartState {
  userId: string
  items: CartItem[]
}

interface CartAction {
  setUser: (userId: string) => void
  addItem: (product: CartProduct) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  getTotalPrice: () => number
  clearCart: () => void
}

type CartStore = CartState & CartAction

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      userId: '',
      items: [],

      setUser: (uid: string) => set({ userId: uid }),

      addItem: (product: CartProduct) => {
        const { items } = get()
        const existing = items.find(i => i.product.id === product.id)

        if (existing) {
          set({
            items: items.map(i =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          })
        } else {
          set({ items: [...items, { product, quantity: 1 }] })
        }
      },

      removeItem: (id: string) => {
        set({ items: get().items.filter(i => i.product.id !== id) })
      },

      updateQuantity: (id: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(id)
        } else {
          set({
            items: get().items.map(i =>
              i.product.id === id ? { ...i, quantity } : i
            )
          })
        }
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, i) => total + i.product.price * i.quantity,
          0
        )
      },

      clearCart: () => set({ items: [] })
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
