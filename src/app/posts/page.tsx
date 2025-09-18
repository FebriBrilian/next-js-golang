import {cookies} from 'next/headers'
import axios from 'axios'
import { authGuard } from '@/app/lib/auth-guard'
import { EditDeleteButtons } from '@/app/posts/extended-button'

interface Post {
  id: string
  title: string
  body: string
} 
export default async function GetPosts() {
  // const router = redirect()
  const guard = await authGuard()

  if (!guard) {
    return (
      <div>
        <h1>Unauthorized</h1>
      </div>
    )
  }

  const token = (await cookies()).get('token')?.value

  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/posts`, {
    headers: { Authorization: `Bearer ${token}` }, 
    withCredentials: true,
  })

  const posts = res.data.data
  return (
    <main className="max-w-2xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>
      {posts.length === 0 && <p>No posts found.</p>}

      <ul>
        {posts.map((post:Post) => (
          <li key={post.id} className="border-b py-2 flex justify-between">
            <div>
              <h2 className="font-semibold">{post.title}</h2>
              <p>{post.body}</p>
            </div>
            <div className="space-x-2">
              <EditDeleteButtons postId={post.id} />
            </div>
          </li>

        ))}
      </ul>
    </main>
  )
} 