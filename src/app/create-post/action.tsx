'use server'

import axios from 'axios'
import {cookies} from 'next/headers'

interface Post {
    title: string
    body: string
}

export async function createPost(data: Post) {
    try{
        const token = (await cookies()).get('token')?.value
        const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/posts`, data, {
            headers: { Authorization: `Bearer ${token}` }
        })
        if (res.status !== 201) {
            return {success:false, error: res.data.message}
        }
        return {success:true}
    } catch (err:unknown) {
        return {success:false, error: (err as Error).message}
    }
}