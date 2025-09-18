'use server'

import axios from 'axios'
import {cookies} from 'next/headers'

interface Profile {
    name: string
    avatar: File
}

export async function GetProfile(){
    const token = (await cookies()).get('token')?.value
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/profile`, {
        headers: { Authorization: `Bearer ${token}` }
    })
    return res.data.data
}

export async function UpdateProfile(data: Profile){
    try {
        const token = (await cookies()).get('token')?.value
        const formData = new FormData()
        formData.append('name', data.name)
        formData.append('avatar', data.avatar)

        const res = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/profile`, formData, {
            headers: { Authorization: `Bearer ${token}` }
        })

        if (res.status !== 200) {
            return {success: false, error: res.data.message}
        }
        return {success: true}
    } catch (err: unknown) {
        return {success: false, error: (err as Error).message}
    }
}