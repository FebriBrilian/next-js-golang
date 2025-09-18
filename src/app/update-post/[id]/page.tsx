'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const postSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters' }),
  body: z.string().min(10, { message: 'Body must be at least 10 characters' }),
})

type PostForm = z.infer<typeof postSchema>

export default function UpdatePostPage() {
  const { id } = useParams()
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // React Hook Form
  const { register, setValue, getValues } = useForm<PostForm>({
    defaultValues: {
      title: '',
      body: '',
    },
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/')
      return
    }

    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setValue('title', res.data?.title || '')
        setValue('body', res.data?.body || '')
      })
      .catch(() => setError('Failed to load post'))
      .finally(() => setLoading(false))
  }, [id, router, setValue])

  const handleUpdate = async () => {
    const values = getValues()
    const result = postSchema.safeParse(values)

    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message)
      alert(messages.join('\n'))
      return
    }

    try {
      const token = localStorage.getItem('token')
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/posts/${id}`,
        result.data,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      router.push('/posts')
    } catch {
      setError('Update failed')
      alert('Update failed')
    }
  }

  if (loading) return <p className="text-center mt-10">Loading...</p>

  return (
    <main className="max-w-md mx-auto mt-10">
      <h1 className="text-xl font-bold mb-4">Update Post</h1>
      {error && <p className="text-red-500">{error}</p>}

      <input
        type="text"
        {...register('title')}
        className="border p-2 w-full mb-2"
        placeholder="Title"
      />

      <textarea
        {...register('body')}
        className="border p-2 w-full mb-2"
        placeholder="Body"
      />

      <button
        onClick={handleUpdate}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Update
      </button>
    </main>
  )
}
