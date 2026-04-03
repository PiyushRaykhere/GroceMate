import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  // Sample featured products data
  const featuredProducts = [
    { id: 1, name: "Premium Smartphone", price: 899, image: "/api/placeholder/300/300" },
    { id: 2, name: "Wireless Headphones", price: 249, image: "/api/placeholder/300/300" },
    { id: 3, name: "Smart Watch", price: 399, image: "/api/placeholder/300/300" },
    { id: 4, name: "Laptop Pro", price: 1299, image: "/api/placeholder/300/300" },
  ];

  // Enhanced categories with more specific options
  const categories = [
    { 
      id: 1, 
      name: "Electronics", 
      icon: "📱", 
      count: 128,
      description: "Smartphones, Laptops, TVs & more",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500" 
    },
    { 
      id: 2, 
      name: "Grocery", 
      icon: "🥑", 
      count: 312,
      description: "Fresh produce, pantry items & essentials",
      bgColor: "bg-green-50",
      iconColor: "text-green-500" 
    },
    { 
      id: 3, 
      name: "Fashion", 
      icon: "👕", 
      count: 245,
      description: "Clothing, shoes, accessories & jewelry",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-500" 
    },
    { 
      id: 4, 
      name: "Home & Kitchen", 
      icon: "🏠", 
      count: 187,
      description: "Appliances, furniture & kitchen essentials",
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-600" 
    },
    { 
      id: 5, 
      name: "Beauty", 
      icon: "✨", 
      count: 156,
      description: "Skincare, makeup & personal care",
      bgColor: "bg-pink-50",
      iconColor: "text-pink-500" 
    },
    { 
      id: 6, 
      name: "Books & Media", 
      icon: "📚", 
      count: 204,
      description: "Books, music, movies & games",
      bgColor: "bg-red-50",
      iconColor: "text-red-500" 
    },
    { 
      id: 7, 
      name: "Sports & Outdoors", 
      icon: "⚽", 
      count: 132,
      description: "Fitness, camping, sports equipment",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-500" 
    },
    { 
      id: 8, 
      name: "Toys & Baby", 
      icon: "🧸", 
      count: 94,
      description: "Toys, baby gear & children's essentials",
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-500" 
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to GroceMate</h1>
              <p className="text-xl mb-8">Discover amazing products at unbeatable prices</p>
              <div className="flex space-x-4">
                <Link to="/product" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Shop Now
                </Link>
                <Link to="/login" className="border border-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors">
                  Sign In
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="/api/placeholder/600/400" 
                alt="Shopping" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Categories Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Shop by Category</h2>
        <p className="text-gray-600 text-center mb-10">Explore our wide range of products across multiple categories</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(category => (
            <div 
              key={category.id} 
              className={`${category.bgColor} rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 flex items-start cursor-pointer border border-gray-100`}
            >
              <div className={`text-4xl ${category.iconColor} mr-4`}>{category.icon}</div>
              <div>
                <h3 className="text-lg font-medium text-gray-800">{category.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{category.description}</p>
                <p className="text-gray-500 text-xs">{category.count} products</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link to="/product" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            View All Categories
          </Link>
        </div>
      </div>


      {/* Featured Products */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
          <Link to="/product" className="text-blue-600 hover:text-blue-800 font-medium">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-800 mb-2">{product.name}</h3>
                <p className="text-blue-600 font-bold mb-2">${product.price}</p>
                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Special Offer */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-xl overflow-hidden">
            <div className="md:flex items-center">
              <div className="md:w-1/2 p-8 md:p-12">
                <div className="text-white">
                  <p className="text-lg font-medium mb-2">Limited Time Offer</p>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Get 25% Off On Your First Purchase</h2>
                  <p className="mb-6">Use code: FIRST25 at checkout</p>
                  <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Shop Now
                  </button>
                </div>
              </div>
              <div className="md:w-1/2">
                <img 
                  src="/api/placeholder/600/400" 
                  alt="Special Offer" 
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      {/* <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-600 mb-8">Stay updated with our latest offers and new arrivals</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div> */}



      {/* Footer Preview */}
      <footer className="bg-gray-800 text-white">
  <div className="max-w-7xl mx-auto px-4 py-12">
    {/* Top Section */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Brand Column */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">GroceMate</h2>
        <p className="text-gray-400 text-sm">Empowering your shopping experience with quality products and exceptional service.</p>
        <div className="flex space-x-4">
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z"></path>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"></path>
            </svg>
          </a>
        </div>
      </div>

      {/* Shopping Column */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-gray-300">Shopping</h3>
        <ul className="space-y-3">
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Products</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Categories</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Deals & Offers</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Gift Cards</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Wishlist</a></li>
        </ul>
      </div>

      {/* Account Column */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-gray-300">My Account</h3>
        <ul className="space-y-3">
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Profile</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Orders</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Addresses</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Payment Methods</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Help Center</a></li>
        </ul>
      </div>

      {/* Newsletter Column */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-gray-300">Newsletter</h3>
        <p className="text-gray-400 text-sm mb-4">Stay informed about new products and exclusive offers.</p>
        <div className="flex">
          <input 
            type="email" 
            placeholder="Your email" 
            className="bg-gray-900 border border-gray-700 text-white rounded-l px-3 py-2 focus:outline-none focus:ring-1 focus:ring-gray-500 w-full text-sm"
          />
          <button className="bg-white text-black font-medium px-4 rounded-r hover:bg-gray-200 transition-colors text-sm">
            Join
          </button>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-gray-800 my-8"></div>

    {/* Bottom Section */}
    <div className="flex flex-col md:flex-row justify-between items-center">
      <p className="text-gray-500 text-sm">© 2025 GroceMate. All rights reserved.</p>
      <div className="flex space-x-6 mt-4 md:mt-0">
        <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms</a>
        <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy</a>
        <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Cookies</a>
        <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Contact Us</a>
      </div>
    </div>
  </div>
</footer>

</div>
  )
}