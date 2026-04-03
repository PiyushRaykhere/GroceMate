import React from 'react'
import Dashboard from './Pages/Dashboard.jsx'
import Productdetails from './Pages/productdetails.jsx'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'

export default function App() {
  
  return (
    <div className="min-h-screen bg-gray-500">
      <BrowserRouter>
      
         <nav className="bg-black shadow-lg p-8 border-b border-gray-200">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h1 className="text-2xl font-bold text-gray-100">Admin Panel</h1>
            </div>
            <div className="flex gap-6">
              <Link to='/' className="text-gray-200 hover:text-blue-800 font-medium transition-colors duration-200 px-3 py-2 rounded hover:bg-blue-50">Dashboard</Link>
              <Link to='/Productdetails' className="text-gray-200 hover:text-blue-800 font-medium transition-colors duration-200 px-3 py-2 rounded hover:bg-blue-50">Product Details</Link>
            </div>
          </div>
         </nav>

        <div className="container mx-auto p-4 mt-4">
          <Routes>
            <Route path='/' element={<Dashboard/>}/>
            <Route path='/Productdetails' element={<Productdetails/>}/>
          </Routes>
        </div>

      </BrowserRouter>
    </div>
  )
}