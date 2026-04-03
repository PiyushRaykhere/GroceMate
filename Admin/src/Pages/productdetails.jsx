import React from 'react'
import axios from 'axios' // Added axios import

export default function productdetails() {
    
    async function handelsubmit(e) {
        e.preventDefault() // Fixed spelling from preventdefault to preventDefault
        
        let Data = {
            name:e.target[0].value,
            image:e.target[1].value,
            count:e.target[2].value,
            description:e.target[3].value,
            category:e.target[4].value
        };
        
        let Res = await axios.post('http://localhost:5600/api/productdetails/add', Data)
        console.log(Res.data);
    }


    
  return (
    <div className="max-w-2xl mx-auto p-8 bg-white shadow-md rounded-lg mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h2>
      <form onSubmit={handelsubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
          <input 
            type="text" 
            id="name"
            placeholder="Enter product name" 
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">Product Image URL</label>
          <input 
            type="url" 
            id="image"
            placeholder="Enter image URL" 
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
        <div>
          <label htmlFor="count" className="block text-sm font-medium text-gray-700 mb-1">Product Count</label>
          <input 
            type="number" 
            id="count"
            placeholder="Enter product quantity" 
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Product Description</label>
          <input 
            type="text" 
            id="description"
            placeholder="Enter product description" 
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
         <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Product category</label>
          <input 
            type="text" 
            id="category"
            placeholder="Enter product category" 
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
        >
          Add Product
        </button>
      </form>
    </div>
  )
}