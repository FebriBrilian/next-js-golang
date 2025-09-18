'use server'

import {cookies} from 'next/headers'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || ''

export async function authGuard() {
    const cookiesStore = await cookies()
    const token = cookiesStore.get('token')
    if (!token) {
        return {success: false, error: 'Unauthorized'}
    }
    
    try{
        jwt.verify(token.value, JWT_SECRET)
        return {success:true}
    } catch (err:unknown) {
        return {success:false, error: (err as Error).message}
    }
    
}