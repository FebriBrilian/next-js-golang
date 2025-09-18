'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { authGuard } from '@/app/lib/auth-guard'
import { getDetailProduct } from '@/app/product/action'

interface Product {
  ID: string
  Name: string
  Slug: string
  Price: number
  Stock: number
  ImageURL: string
}

export default function DetailProductPage() {
  const { slug } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)

  useEffect(() => {
    const init = async () => {
      const auth = await authGuard()
      if (!auth.success) {
        router.push('/')
        return
      }

      try {
        const fetchProduct = await getDetailProduct(slug as string)
        setProduct(fetchProduct)
      } catch {
        alert('Fetch failed')
      }
    }
    init()
  }, [slug, router])

  if (!product) {
    return <p className="text-center mt-10">Loading...</p>
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl mt-6 p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={process.env.NEXT_PUBLIC_API_URL+product.ImageURL}
        alt={product.Name}
        className="w-full h-64 object-cover rounded-lg"
      />
      <div className="mt-4">
        <h1 className="text-xl font-bold">{product.Name}</h1>
        <p className="text-gray-600">Harga: Rp {product.Price.toLocaleString()}</p>
        <p className="text-gray-600">Stok: {product.Stock}</p>
      </div>

      <button
        onClick={() => router.back()}
        className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg"
      >
        ← Back
      </button>
    </div>
  )
}
