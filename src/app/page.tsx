'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LoginAction } from '@/app/action'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter")
})

export default function LoginPage() {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const router = useRouter()

  const handleLogin = async () => {
    try {
      const result = loginSchema.safeParse({ email, password })

      if (!result.success) {
        const messages = result.error.issues.map(issue => issue.message)
        alert(messages)
        return
      }

      setErrors({})
      const login = await LoginAction({ email, password })

      if (login.success) {
        router.push('/dashboard')
      } else {
        // console.log(login.error)
        router.push('/')
      }
    } catch (err: unknown) {
      console.log(err)
    }
  }

  return (
    <main className="max-w-md mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      
      <input
        type="email"
        placeholder="Email"
        className="w-full border mb-1 p-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {errors.email && <p className="text-red-500 text-sm mb-2">{errors.email}</p>}

      <input
        type="password"
        placeholder="Password"
        className="w-full border mb-1 p-2"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {errors.password && <p className="text-red-500 text-sm mb-2">{errors.password}</p>}

      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white w-full py-2 rounded"
      >
        Login
      </button>
    </main>
  )
}
