import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [showLogin, setShowLogin] = useState(false)
  const [userData, setUserData] = useState({})

  useEffect(() => {
    let token = localStorage.getItem('token')
    if (token) {
      setShowLogin(true)
      let user = localStorage.getItem('user')
      setUserData(JSON.parse(user))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setShowLogin(false)
    setUserData({})
  }

  return (  
    <nav className="bg-gray-800 text-white p-3 shadow-md">
      <div className="container m-auto h-15 flex justify-between items-center">
        <div className="text-4xl font-bold">GroceMate</div>
        <div>
          <ul className="flex space-x-6 items-center">
            <li><Link to='/' className="hover:text-blue-300 transition-colors">Home</Link></li>
            <li><Link to='/product' className="hover:text-blue-300 transition-colors">Product</Link></li>
            <li><Link to='/cart' className="hover:text-blue-300 transition-colors">Cart</Link></li>
            
            {showLogin ? (
              <div className="flex items-center space-x-4 ml-4">
                <div className="flex items-center space-x-2">
                  <img 
                    src={userData.profilePicture || "https://via.placeholder.com/32"} 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <p className="font-medium">{userData.user}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-red-600 px-3 py-1 rounded-md hover:bg-red-700 transition-colors text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <li><Link to='/login' className="bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">Login</Link></li>
                <li><Link to='/signup' className="bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">Signup</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}