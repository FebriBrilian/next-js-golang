'use client'

import { authGuard } from '@/app/lib/auth-guard'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { StockInAction } from '@/app/stock-in/action'
import { z } from 'zod'
import { useForm } from 'react-hook-form'

const stockInSchema = z.object({
  product_id: z.string().uuid({ message: 'Product ID harus berupa UUID' }),
  outlet_id: z.string().uuid({ message: 'Outlet ID harus berupa UUID' }),
  quantity: z.number().min(1, { message: 'Quantity minimal 1' }),
  transaction_id: z
    .string()
    .uuid({ message: 'Transaction ID harus berupa UUID' })
    .optional()
    .or(z.literal('')),
})

type StockInForm = z.infer<typeof stockInSchema>

export default function StockInPage() {
  const router = useRouter()

  const { register, getValues } = useForm<StockInForm>({
    defaultValues: {
      product_id: '',
      outlet_id: '',
      quantity: 0,
      transaction_id: '',
    },
  })

  useEffect(() => {
    const auth = async () => {
      const auth = await authGuard()
      if (!auth.success) {
        router.push('/')
      }
    }
    auth()
  }, [router])

  const handleSubmit = async () => {
    const values = getValues()
    const result = stockInSchema.safeParse(values)

    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message).join('\n')
      alert(messages)
      return
    }

    try {
      const create = await StockInAction(result.data)
      if (create.success) {
        router.push('/inventory-report')
      } else {
        console.log(create.error)
        alert(create.error)
      }
    } catch (err: unknown) {
      console.log(err)
      alert('Terjadi kesalahan saat menyimpan data')
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Input Stock In</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Product ID</label>
          <input
            type="text"
            {...register('product_id')}
            className="w-full border rounded px-3 py-2"
            placeholder="UUID Product"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Outlet ID</label>
          <input
            type="text"
            {...register('outlet_id')}
            className="w-full border rounded px-3 py-2"
            placeholder="UUID Outlet"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Quantity</label>
          <input
            type="number"
            {...register('quantity', { valueAsNumber: true })}
            className="w-full border rounded px-3 py-2"
            placeholder="Jumlah"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Transaction ID (Opsional)
          </label>
          <input
            type="text"
            {...register('transaction_id')}
            className="w-full border rounded px-3 py-2"
            placeholder="UUID Transaksi"
          />
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Simpan
        </button>
      </div>
    </div>
  )
}
