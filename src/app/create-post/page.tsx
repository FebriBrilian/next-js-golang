'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createPost } from '@/app/create-post/action'
import { authGuard } from '@/app/lib/auth-guard'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const postSchema = z.object({
  title: z.string().min(3, { message: 'Judul minimal 3 karakter' }),
  body: z.string().min(10, { message: 'Isi minimal 10 karakter' }),
})

type PostForm = z.infer<typeof postSchema>

export default function CreatePostPage() {
  const router = useRouter()
  const { register, getValues } = useForm<PostForm>({
    defaultValues: {
      title: '',
      body: '',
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

  const handleSubmit = async () => {
    const values = getValues()
    const result = postSchema.safeParse(values)

    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message).join('\n')
      alert(messages)
      return
    }

    try {
      const create = await createPost(result.data)
      if (create.success) {
        router.push('/posts')
      } else {
        console.log(create.error)
        alert(create.error)
      }
    } catch (err: unknown) {
      console.log(err)
      alert('Terjadi kesalahan saat membuat post')
    }
  }

  return (
    <main className="max-w-md mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Create Post</h1>

      <input
        type="text"
        placeholder="Title"
        className="w-full border mb-2 p-2"
        {...register('title')}
      />

      <textarea
        placeholder="Body"
        className="w-full border mb-2 p-2"
        rows={5}
        {...register('body')}
      />

      <button
        type="button"
        onClick={handleSubmit}
        className="bg-blue-500 text-white w-full py-2 rounded"
      >
        Submit
      </button>
    </main>
  )
}
