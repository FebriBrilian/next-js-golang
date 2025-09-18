'use server'

import axios from 'axios'
import {cookies} from 'next/headers'

interface FormData {
    product_id: string
    outlet_id: string
    quantity: number
    transaction_id?: string
}

export async function StockInAction(data: FormData) {
    const token = (await cookies()).get('token')?.value

    try {
        const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/inventories`, data, {
            headers: { Authorization: `Bearer ${token}` }
        })
        if (res.status !== 201) {
            return {success: false, error: res.data.message}
        }
        return {success: true}
    } catch (err: unknown) {
        return {success: false, error: (err as Error).message}
    }
}