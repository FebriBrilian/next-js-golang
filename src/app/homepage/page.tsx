"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authGuard } from '@/app/lib/auth-guard'
import { getAllProduct } from '@/app/homepage/action'

import { useCartStore } from '@/store/cart-store'

interface Product {
  ID: string;
  Name: string;
  Slug: string;
  Price: number;
  Stock: number;
  ImageURL: string;
}

export default function HomePage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])

  const addItem = useCartStore((state) => state.addItem)

  const detailProduct = async (slug: string) => {
    router.push(`/product/${slug}/`)
  }

  useEffect(() => {
    const auth = async () => {
      const auth = await authGuard()
      if (!auth.success) {
        router.push('/')
      }
    }
    auth()

    const fetchProducts = async () => {
      const result = await getAllProduct()
      setProducts(result)
    }
    fetchProducts()
  }, [router])

  return (
    <main className="font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
        <div className="text-2xl font-bold text-yellow-700">Furniro</div>
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><a href="#home" className="hover:text-yellow-700">Home</a></li>
          <li><a href="#shop" className="hover:text-yellow-700">Shop</a></li>
          <li><a href="#about" className="hover:text-yellow-700">About</a></li>
          <li><a href="#contact" className="hover:text-yellow-700">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-gray-50 px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-yellow-700 mb-4">
          Discover Our New Collection
        </h1>
        <p className="text-gray-600 mb-6 max-w-xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Ullamcorper mattis, pulvinar dapibus leo.
        </p>
        <button className="bg-yellow-700 text-white px-6 py-3 rounded-md hover:bg-yellow-800">
          Buy Now
        </button>
      </section>

      {/* Products Section */}
      <section id="shop" className="px-6 py-16 bg-gray-50">
        <h2 className="text-2xl font-bold text-center mb-10">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {products.slice(0,8).map((p) => (
            <div 
              key={p.ID} 
              className="bg-white shadow rounded-lg overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={process.env.NEXT_PUBLIC_API_URL + p.ImageURL}
                alt={p.Name}
                className="w-full h-56 object-cover cursor-pointer"
                onClick={detailProduct.bind(null, p.Slug)}
              />
              <div className="p-4">
                <h3 className="font-semibold">{p.Name}</h3>
                <p className="text-gray-600">{p.Price}</p>
                <button
                  onClick={() =>
                    addItem({
                      id: p.ID,
                      name: p.Name,
                      slug: p.Slug,
                      price: p.Price,
                      stock: p.Stock,
                      imageUrl: p.ImageURL,
                    })
                  }
                  className="mt-3 bg-yellow-700 text-white w-full py-2 rounded hover:bg-yellow-800"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-16 bg-white text-center">
        <h2 className="text-2xl font-bold mb-6">About Us</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Furniro is a modern furniture store that provides high-quality and stylish furniture 
          for your home. Our mission is to bring comfort, beauty, and functionality into every room. 
          We believe furniture is more than just decor — it’s a part of your lifestyle.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-16 bg-gray-100 text-center">
        <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
        <p className="text-gray-600 mb-6">Have questions? Reach out to us!</p>
        <form className="max-w-md mx-auto space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded h-32" />
          <button type="submit" className="bg-yellow-700 text-white px-6 py-3 rounded-md hover:bg-yellow-800 w-full">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 bg-gray-900 text-white text-center">
        <p className="text-sm">© 2025 Furniro. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="hover:text-yellow-500">Facebook</a>
          <a href="#" className="hover:text-yellow-500">Instagram</a>
          <a href="#" className="hover:text-yellow-500">Twitter</a>
        </div>
      </footer>
    </main>
  )
}
