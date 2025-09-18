import {cookies} from 'next/headers'
import axios from 'axios'

interface FormData {
    name: string
    email: string
    password: string
}
export async function RegisterAction(data: FormData){
    try {
        await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/register`, data)
        return {success : true}
    } catch (err:unknown) {
        return {success : false, error : (err as Error).message}
    }
}