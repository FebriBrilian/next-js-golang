'use client'

import { authGuard } from '@/app/lib/auth-guard'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createProductAction } from '@/app/create-product/action'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import Image from 'next/image'

const productSchema = z.object({
  name: z.string().min(3, { message: 'Nama minimal 3 karakter' }),
  price: z.number().positive({ message: 'Harga harus lebih dari 0' }),
  stock: z.number().min(0, { message: 'Stok minimal 0' }),
  image: z.instanceof(File, { message: 'File gambar harus diupload' }),
  // Tambahan: tipe varian produk (opsional supaya tidak memaksa user selalu isi)
  type: z
    .array(
      z.object({
        color: z.string().min(1, { message: 'Warna harus diisi' }),
        stock: z.number().min(0, { message: 'Stok minimal 0' }),
      })
    )
    .optional(),
})

type ProductForm = z.infer<typeof productSchema>

export default function CreateProductPage() {
  const router = useRouter()
  const [preview, setPreview] = useState<string | null>(null)

  // State lokal untuk manage type
  const [types, setTypes] = useState<{ color: string; stock: number }[]>([])

  const { register, getValues, setValue } = useForm<ProductForm>({
    defaultValues: {
      name: '',
      price: 0,
      stock: 0,
      image: undefined as unknown as File,
      type: [], // default kosong
    },
  })

  useEffect(() => {
    const checkAuth = async () => {
      const auth = await authGuard()
      if (!auth.success) {
        router.push('/')
      }
    }
    checkAuth()
  }, [router])

  // Tambah type baru
  const addType = () => {
    setTypes((prev) => {
      const next = [...prev, { color: '', stock: 0 }]
      setValue('type', next)
      return next
    })
  }

  // Update field color/stock pada varian index tertentu
  const updateType = (
    index: number,
    field: 'color' | 'stock',
    value: string | number
  ) => {
    setTypes((prev) => {
      const next = prev.map((t, i) =>
        i === index ? { ...t, [field]: value } : t
      )
      setValue('type', next)
      return next
    })
  }

  // Hapus varian
  const removeType = (index: number) => {
    setTypes((prev) => {
      const next = prev.filter((_, i) => i !== index)
      setValue('type', next)
      return next
    })
  }

  const handleSubmit = async () => {
    // Pastikan nilai types tersimpan di form sebelum validasi
    setValue('type', types)

    const values = getValues()
    const result = productSchema.safeParse(values)
    console.log(result)

    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message).join('\n')
      alert(messages)
      return
    }

    try {
      const create = await createProductAction(result.data)
      if (create.success) {
        router.push('/dashboard')
      } else {
        console.log(create.error)
        alert(create.error)
      }
    } catch (err: unknown) {
      console.log(err)
      alert('Terjadi kesalahan saat menyimpan produk')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Add Product</h1>

        <label className="block mb-2 text-sm font-medium text-gray-700">
          Name
        </label>
        <input
          type="text"
          placeholder="Enter product name"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring focus:ring-blue-300"
          {...register('name')}
        />

        <label className="block mb-2 text-sm font-medium text-gray-700">
          Price
        </label>
        <input
          type="number"
          placeholder="Enter price"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring focus:ring-blue-300"
          {...register('price', { valueAsNumber: true })}
        />

        <label className="block mb-2 text-sm font-medium text-gray-700">
          Stock
        </label>
        <input
          type="number"
          placeholder="Enter stock"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-6 focus:outline-none focus:ring focus:ring-blue-300"
          {...register('stock', { valueAsNumber: true })}
        />

        <label className="block mb-2 text-sm font-medium text-gray-700">
          Image
        </label>
        <input
          type="file"
          accept="image/*"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) {
              setValue('image', file)
              setPreview(URL.createObjectURL(file))
            }
          }}
        />

        {preview && (
          <div className="mb-6">
            <Image
              width={400}
              height={400}
              src={preview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-md border"
            />
          </div>
        )}

        {/* --- VARIANT / TYPE SECTION --- */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Type</h2>

          {types.length === 0 && (
            <p className="text-sm text-gray-500 mb-2">
              Tidak ada varian. Klik Add Type untuk menambahkan warna & stok.
            </p>
          )}

          {types.map((t, idx) => (
            <div key={idx} className="flex gap-2 items-center mb-2">
              <input
                type="text"
                placeholder="Color"
                value={t.color}
                onChange={(e) => updateType(idx, 'color', e.target.value)}
                className="flex-1 border rounded px-2 py-1"
              />
              <input
                type="number"
                placeholder="Stock"
                value={t.stock}
                onChange={(e) => updateType(idx, 'stock', Number(e.target.value))}
                className="w-24 border rounded px-2 py-1"
              />
              <button
                type="button"
                onClick={() => removeType(idx)}
                className="px-2 py-1 bg-red-500 text-white rounded"
                title="Remove variant"
              >
                ×
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={addType}
            className="mt-2 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition duration-200"
          >
            + Add Type
          </button>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-200"
        >
          Save Product
        </button>
      </div>
    </div>
  )
}
