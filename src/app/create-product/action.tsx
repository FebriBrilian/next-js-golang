'use server'

import axios from 'axios'
import {cookies} from 'next/headers'

interface FormDataType{
    name: string
    price: number
    stock: number
    image: File
    type? : {color: string, stock: number}[]    
}

export async function createProductAction(data: FormDataType){
    const token = (await cookies()).get('token')?.value
    try{
        const formData = new FormData()
        formData.append('name', data.name)
        formData.append('price', String(data.price))
        formData.append('stock', String(data.stock))
        formData.append('image', data.image)
        formData.append('type', JSON.stringify(data.type))

        const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/products`,
        formData,
        {
            headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
            },
        }
        )

        if (res.status !== 201) {
        return { success: false, error: res.data.message }
        }
        return {success: true}
    } catch (err: unknown) {
        return {success: false, error: (err as Error).message}
    }
}