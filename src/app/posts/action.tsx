'use server'

import {cookies} from 'next/headers'
import axios from 'axios'

export async function deletePost(id: string){
    try{
        const token = (await cookies()).get('token')?.value
        await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/posts/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        
        return {success: true}
    } catch (err:unknown) {
        return {success: false, error: (err as Error).message}
    }
}