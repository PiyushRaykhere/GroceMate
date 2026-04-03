import React from 'react'

export default function cart({cart}) {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      <div className="space-y-4">
        {
          cart.map((a) => (
            <div key={a.id} className="flex items-center border rounded-lg shadow-sm p-4 bg-white">
              <div className="w-24 h-24 flex-shrink-0">
                <img src={a.image} alt={a.name} className="w-full h-full object-cover rounded-md" />
              </div>
              <div className="ml-4 flex-grow">
                <h2 className="font-semibold text-lg">{a.name}</h2>
                <p className="text-gray-600 text-sm mt-1">{a.description}</p>
              </div>
              <div className="flex items-center ml-auto">
                <div className="bg-gray-100 px-4 py-2 rounded-md">
                  <p className="font-medium text-center">Qty: {a.count}</p>
                </div>
              </div>
            </div>
          ))
        }
        
      </div>
      {cart.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">Your cart is empty</p>
        </div>
      )}
    </div>
  )
}