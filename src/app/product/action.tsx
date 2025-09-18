'use server'

import axios from 'axios'
import {cookies} from 'next/headers'

export async function getDetailProduct(slug: string) {
    const token = (await cookies()).get('token')?.value
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/product/${slug}`, {
        headers: { Authorization: `Bearer ${token}` }
    })
    return res.data.data
}