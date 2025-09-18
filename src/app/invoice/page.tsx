'use client'

import { useState, useEffect } from 'react'
import { authGuard } from '@/app/lib/auth-guard'
import { useRouter } from 'next/navigation'

const banks = ['BCA', 'BRI', 'Mandiri']
const ewallets = ['ShopeePay', 'Gopay', 'Ovo', 'Dana']
const others = ['Qris']

export default function InvoicePage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const auth = await authGuard()
      if (!auth.success) {
        router.push('/')
      }
    }
    checkAuth()
  })
    
  const handlePayment = () => {
    if (!selectedMethod) {
      alert('Silakan pilih metode pembayaran terlebih dahulu.')
      return
    }
    alert(`Pembayaran menggunakan ${selectedMethod} berhasil diproses!`)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Invoice Pembayaran</h1>

        {/* Ringkasan Keranjang */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Ringkasan Pesanan</h2>
          <div className="bg-gray-50 rounded-lg p-4 shadow-sm">
            <div className="flex justify-between">
              <span>Kaos Polos x2</span>
              <span>Rp 240.000</span>
            </div>
            <div className="flex justify-between">
              <span>Celana Jeans x1</span>
              <span>Rp 350.000</span>
            </div>
            <div className="flex justify-between font-semibold border-t mt-2 pt-2">
              <span>Total</span>
              <span>Rp 590.000</span>
            </div>
          </div>
        </div>

        {/* Pilihan Pembayaran */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Pilih Metode Pembayaran</h2>

          {/* Debit / Kredit */}
          <div className="mb-4">
            <h3 className="font-medium mb-2">Debit / Kredit</h3>
            <div className="grid grid-cols-3 gap-3">
              {banks.map((bank) => (
                <button
                  key={bank}
                  onClick={() => setSelectedMethod(bank)}
                  className={`p-3 rounded-lg border ${
                    selectedMethod === bank
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 bg-white'
                  } hover:border-blue-400`}
                >
                  {bank}
                </button>
              ))}
            </div>
          </div>

          {/* E-Wallet */}
          <div className="mb-4">
            <h3 className="font-medium mb-2">E-Wallet</h3>
            <div className="grid grid-cols-2 gap-3">
              {ewallets.map((ewallet) => (
                <button
                  key={ewallet}
                  onClick={() => setSelectedMethod(ewallet)}
                  className={`p-3 rounded-lg border ${
                    selectedMethod === ewallet
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-300 bg-white'
                  } hover:border-green-400`}
                >
                  {ewallet}
                </button>
              ))}
            </div>
          </div>

          {/* Other */}
          <div>
            <h3 className="font-medium mb-2">Other</h3>
            <div className="flex gap-3">
              {others.map((other) => (
                <button
                  key={other}
                  onClick={() => setSelectedMethod(other)}
                  className={`p-3 rounded-lg border flex-1 ${
                    selectedMethod === other
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-300 bg-white'
                  } hover:border-purple-400`}
                >
                  {other}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tombol Bayar */}
        <button
          onClick={handlePayment}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Bayar Sekarang
        </button>
      </div>
    </div>
  )
}
