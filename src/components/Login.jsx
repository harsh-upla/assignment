import React from 'react'
import { useState } from 'react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const stored = localStorage.getItem('user')
    if (!stored) {
      setMessage('No user registered')
      return
    }
    try {
      const parsed = JSON.parse(stored)
      if (parsed.email === email && parsed.password === password) {
        localStorage.setItem('isLoggedIn', 'true')
        window.location.hash = '#/home'
      } else {
        setMessage('Invalid credentials')
      }
    } catch (e) {
      setMessage('Invalid user data')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-6">
      <h1 className='text-2xl mb-4'>Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} className='border border-black rounded-lg px-3 py-2' type="email" name="email" id="mail-input" placeholder='enter mail' />
        <input value={password} onChange={(e) => setPassword(e.target.value)} className='border border-black rounded-lg px-3 py-2' type="password" name="password" id="pass-input" placeholder='enter password' />
        <button type="submit" className='bg-green-600 text-white px-4 py-2 rounded mt-2'>Login</button>
        {message && <p className="text-sm text-red-600">{message}</p>}
      </form>
    </div>
  )
}

export default Login
