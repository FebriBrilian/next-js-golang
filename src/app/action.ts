'use server'

import {cookies} from 'next/headers'
import axios from 'axios'


interface FormData{
    email: string
    password: string
}

export async function LoginAction(data: FormData){
    try {
      const cookieStore = await cookies()
      console.log("link api",process.env.NEXT_PUBLIC_API_URL)
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/login`, data,{
        headers :{
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        withCredentials: true
      })
      cookieStore.set('token', response.data.data.access_token, {
        maxAge: 60 * 60
      })
      console.log(cookieStore.get('token'))
      return {success : true}
    } catch (err:unknown) {
        return {success : false, error : (err as Error).message}
    }
}