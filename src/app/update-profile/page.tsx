'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { authGuard } from '@/app/lib/auth-guard'
import { GetProfile, UpdateProfile } from './action'
import { z } from 'zod'
import Resizer from 'react-image-file-resizer'

const profileSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  avatar: z
    .instanceof(File)
    .or(z.null())
    .refine((file) => file !== null && file.size > 0, { message: 'Avatar file is required' })
})
type ProfileForm = z.infer<typeof profileSchema>

export default function UpdateProfilPage() {
  const router = useRouter()
  const [preview, setPreview] = useState<string | null>(null) 

  const { register, setValue, getValues } = useForm<ProfileForm>({
    defaultValues: {
      name: '',
      avatar: undefined,
    },
  })

  useEffect(() => {
    const checkAuth = async () => {
      const auth = await authGuard()
      if (!auth.success) {
        router.push('/')
      }
    }

    const getProfile = async () => {
      const profile = await GetProfile()
      if (profile) {
        setValue('name', profile.name) 
      } else {
        console.log(profile.error)
      }
    }

    getProfile()
    checkAuth()
  }, [router, setValue])

  const handleFileChange = (file: File | null) => {
    if (!file) {
      setValue('avatar', null)
      setPreview(null)
      return
    }

    // Resize file to 1:1
    Resizer.imageFileResizer(
      file,
      300, 
      300, 
      'JPEG', 
      90,
      0, 
      (uri) => {
        if (uri instanceof File) {
          setValue('avatar', uri)
          setPreview(URL.createObjectURL(uri))
        }
      },
      'file'
    )
  }

  const handleUpdate = async () => {
    try {
      const formValues = getValues()
      const validated = profileSchema.safeParse(formValues)

      if (!validated.success) {
        const errorMessages = Object.values(validated.error.flatten().fieldErrors)
          .flat()
          .join('\n')
        alert(errorMessages)
        return
      }

      const update = await UpdateProfile({
        name: validated.data.name,
        avatar: validated.data.avatar!,
      })

      if (update.success) {
        router.push('/dashboard')
      } else {
        alert(update.error || 'Update failed')
      }
    } catch (err: unknown) {
      console.log(err)
      alert('Something went wrong')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Update Profile
      </h1>

      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          {...register('name')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          placeholder="Enter your name"
        />
      </div>

      <div className="mb-6">
        <label htmlFor="avatar" className="block text-sm font-medium text-gray-700 mb-2">
          Avatar
        </label>
        <input
          type="file"
          id="avatar"
          accept="image/*"
          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
          className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />

        {/* Preview Image */}
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt="Avatar Preview"
            className="mt-4 w-32 h-32 object-cover rounded-md mx-auto"
          />
        )}
      </div>

      <button
        onClick={handleUpdate}
        className="w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Update
      </button>
    </div>
  )
}
