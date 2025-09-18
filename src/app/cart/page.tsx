'use client'

import { useCartStore } from '@/store/cart-store' 
// import Image from 'next/image'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } =
    useCartStore()

  if (items.length === 0) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-semibold">🛒 Keranjang kosong</h2>
        <p className="text-gray-600">Tambahkan produk untuk mulai belanja!</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">🛍 Keranjang Belanja</h1>

      <div className="space-y-4">
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="flex items-center justify-between border p-4 rounded-lg shadow-sm"
          >
            <div className="flex items-center space-x-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={process.env.NEXT_PUBLIC_API_URL + product.imageUrl}
                alt={product.name}
                width={64}
                height={64}
                className="rounded"
              />
              <div>
                <h2 className="font-semibold">{product.name}</h2>
                <p className="text-sm text-gray-500">Rp {product.price}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                +
              </button>

              <button
                onClick={() => removeItem(product.id)}
                className="ml-4 text-red-500 hover:underline"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total Section */}
      <div className="mt-8 border-t pt-4 flex justify-between items-center">
        <h2 className="text-lg font-bold">Total: Rp {getTotalPrice()}</h2>
        <button
          onClick={clearCart}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Kosongkan Keranjang
        </button>
      </div>
    </div>
  )
}
