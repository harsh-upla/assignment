import React from 'react'
import { useState } from 'react'

const Register = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email || !password) {
            setMessage('Please provide email and password')
            return
        }
        const user = { email, password }
        localStorage.setItem('user', JSON.stringify(user))
        setMessage('Registered successfully')
        window.location.hash = '#/login'
    }

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h1 className="text-2xl mb-4">Register</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <label>Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} className='border border-black rounded-lg px-3 py-2' placeholder='enter email' type="email" name="email" />
                <label>Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} className='border border-black rounded-lg px-3 py-2' placeholder='enter password' type="password" name="password" />
                <button type="submit" className='bg-blue-600 text-white px-4 py-2 rounded mt-2'>Register</button>
                {message && <p className="text-sm text-green-600">{message}</p>}
            </form>
        </div>
    )
}

export default Register