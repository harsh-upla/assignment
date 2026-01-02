import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Register from './components/Register'

function App() {
  const [page, setPage] = useState('register')
  const [userEmail, setUserEmail] = useState('')

  useEffect(() => {
    const updateFromHash = () => {
      const h = window.location.hash.replace('#/', '')
      if (h === 'login' || h === 'register' || h === 'home') setPage(h)
    }
    updateFromHash()
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (parsed && parsed.email) setUserEmail(parsed.email)
      } catch (e) {}
    }
  }, [page])

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    window.location.hash = '#/login'
    setPage('login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6">
        {page === 'register' && <Register />}
        {page === 'login' && <Login />}
        {page === 'home' && (
          <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h1 className="text-2xl mb-4">Welcome</h1>
            <p className="mb-4">Logged in as {userEmail}</p>
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
          </div>
        )}
      </div>
    </div>
    /*
        <div className="">
          
        </div>
    */
  )
}

export default App
