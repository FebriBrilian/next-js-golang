'use server'

import { cookies } from 'next/headers'
import axios from 'axios'

export async function getAllProduct() {
    const token = (await cookies()).get('token')?.value
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products`, {
        headers: { Authorization: `Bearer ${token}` }
    })
    return res.data.data
}