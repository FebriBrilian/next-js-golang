'use client'
import { useRouter } from 'next/navigation'
import {deletePost} from '@/app/posts/action'

export function EditDeleteButtons({ postId }: { postId: string }) {
  const router = useRouter()

  const handleDelete = async (id: string) => {
    try {
      const del = await deletePost(id)
      if (!del.success) {
        console.log(del.error)
      }
      router.push('/posts')
    } catch (err: unknown) {
      console.log(err)
    }
  }

  return (
    <>
      <button
        onClick={() => router.push(`/update-post/${postId}`)}
        className="bg-yellow-500 text-white px-3 py-1 rounded"
      >
        Edit
      </button>
      <button
        className="bg-red-500 text-white px-3 py-1 rounded"
        onClick={() => handleDelete(postId)}
      >
        Delete
      </button>
    </>
  )
}