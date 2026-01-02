import React from 'react'

const Navbar = () => {
    return (
        <div>
            <div className="bg-green-300 w-full flex gap-5 p-4">
                <button onClick={() => (window.location.hash = '#/login')} className='bg-green-800 rounded-2xl text-2xl text-white py-2 px-4'>
                    Login
                </button>

                <button onClick={() => (window.location.hash = '#/register')} className='bg-green-800 rounded-2xl text-2xl text-white py-2 px-4'>
                    Register
                </button>
            </div>
        </div>
    )
}

export default Navbar