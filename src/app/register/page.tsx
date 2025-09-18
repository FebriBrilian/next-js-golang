'use client'

import { useRouter } from 'next/navigation'
import { RegisterAction } from '@/app/register/action'
import { z } from 'zod'
import { useForm } from 'react-hook-form'

const registerSchema = z.object({
  name: z.string().min(3, { message: 'Nama minimal 3 karakter' }),
  email: z.string().email({ message: 'Format email tidak valid' }),
  password: z.string().min(6, { message: 'Password minimal 6 karakter' }),
})

type RegisterForm = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const router = useRouter()

  const { register, getValues } = useForm<RegisterForm>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })

  const handleRegister = async () => {
    const values = getValues()
    const result = registerSchema.safeParse(values)

    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message).join('\n')
      alert(messages)
      return
    }

    try {
      const registerRes = await RegisterAction(result.data)
      if (registerRes.success) {
        router.push('/')
      } else {
        console.log(registerRes.error)
        alert(registerRes.error)
      }
    } catch (err: unknown) {
      console.log(err)
      alert('Terjadi kesalahan saat register')
    }
  }

  return (
    <main className="max-w-md mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Register</h1>

      <input
        type="text"
        placeholder="Name"
        className="w-full border mb-2 p-2"
        {...register('name')}
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full border mb-2 p-2"
        {...register('email')}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border mb-2 p-2"
        {...register('password')}
      />

      <button
        type="button"
        onClick={handleRegister}
        className="bg-blue-500 text-white w-full py-2 rounded"
      >
        Register
      </button>
    </main>
  )
}
