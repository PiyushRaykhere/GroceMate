import React,{useState} from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Product from './pages/product.jsx'
import Productdetails from './pages/productdetails.jsx'
import Cart from './pages/cart.jsx'

import Signup from './components/signup.jsx'
import  Login from './components/login.jsx'

import {BrowserRouter, Routes, Route} from 'react-router-dom'

export default function app() {

  //state ka use Login
  // let [showLogin, setshowLogin] = useState(false)

  //state ka use Addtocart
  let [cart, setcart] = useState([])

  let AddTocart = (item)=>{
     setcart([...cart, item])
  }

  return (
    <div>
      <BrowserRouter>
        <Navbar/>
         <Routes>
          
           <Route path='/' element={<Home/>}/>
           <Route path='/product' element={<Product/>}/>
           <Route path='/product/:Pcategory/productdetails' element={<Productdetails AddTocart={AddTocart}/>}/>
           <Route path='/cart' element={<Cart cart={cart}/>}/>
           {/* <Route path='/signup' element={<Signup   setshowLogin={setshowLogin} />}/> */}
           <Route path='/signup' element={<Signup/>}/>
           <Route path='/login' element={<Login/>}/>

         </Routes>
      </BrowserRouter>
    </div>
  )
}
