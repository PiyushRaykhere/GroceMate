import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import mongoose from 'mongoose'
import 'dotenv/config'

//importRouter-------
import UserRouter from './routers/user.js'
import ProductdetailsRouter from './routers/productdetails.js'


//middleware---------
// import authmiddleware from './middleware/authmiddleware.js'



let app = express()
app.use(cors())
app.use(bodyParser.json())


//mongoconn--------
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log('connected to mongo........')
})


let Product = [
    { 
      id: 1, 
      name: "Grocery", 
      image: "https://api.time.com/wp-content/uploads/2014/06/us_supermarket_aisle.jpg", 
      count: 312,
      description: "Fresh produce, pantry items & essentials",
      Pcategory:"Grocery"
    },
    { 
      id: 2, 
      name: "Electronics", 
      image: "http://technotraits.com/wp-content/uploads/2019/05/Electronic-4.jpg", 
      count: 128,
      description: "Smartphones, Laptops, TVs & more",
      Pcategory:"Electronics"
    },
    { 
      id: 3, 
      name: "Fashion", 
      image: "https://stpaulsmaumee.org/wp-content/uploads/2019/11/fash-fashion-1080x675.jpg", 
      count: 245,
      description: "Clothing, shoes, accessories & jewelry",
      Pcategory:"Fashion"
    },
    { 
      id: 4, 
      name: "Beauty", 
      image: "https://cdn.shopify.com/s/files/1/0554/9424/6423/files/hero-desk_2_a7af6170-3cff-4876-8b2d-043b294b4927.png?v=1654967076", 
      count: 156,
      description: "Skincare, makeup & personal care",
      Pcategory:"Beauty"
    }
  ]

// let Productdetails = [
//             { 
//               id: 1, 
//               name: "Basmati Rice", 
//               image: "https://m.media-amazon.com/images/I/81C9E8Pv9+L._AC_SL1500_.jpg", 
//               count: 50,
//               description: "Premium quality long-grain basmati rice",
//               category: "Grocery"
//             },
//             { 
//               id: 2, 
//               name: "Wheat Flour", 
//               image: "https://m.media-amazon.com/images/I/91PRVPvWvWL._AC_SL1500_.jpg", 
//               count: 40,
//               description: "Whole wheat flour for soft rotis and bread",
//               category: "Grocery"
//             },
//             { 
//               id: 3, 
//               name: "Sunflower Oil", 
//               image: "https://m.media-amazon.com/images/I/71i7JMaD6rL._AC_SL1500_.jpg", 
//               count: 60,
//               description: "Refined sunflower cooking oil",
//               category: "Grocery"
//             },
//             { 
//               id: 4, 
//               name: "Lentils (Dal)", 
//               image: "https://m.media-amazon.com/images/I/81EGcP7h5TL._AC_SL1500_.jpg", 
//               count: 70,
//               description: "High-protein pulses - toor dal, moong dal, chana dal",
//               category: "Grocery"
//             },
//             { 
//               id: 5, 
//               name: "Sugar", 
//               image: "https://m.media-amazon.com/images/I/81DE6+XKcjL._AC_SL1500_.jpg", 
//               count: 85,
//               description: "Refined white sugar for daily use",
//               category: "Grocery"
//             },
//             { 
//               id: 6, 
//               name: "Salt", 
//               image: "https://m.media-amazon.com/images/I/71b9uKvlxZL._AC_SL1500_.jpg", 
//               count: 95,
//               description: "Iodized salt for cooking and seasoning",
//               category: "Grocery"
//             },
//             { 
//               id: 7, 
//               name: "Tea Leaves", 
//               image: "https://m.media-amazon.com/images/I/71X2IVKKpGL._AC_SL1500_.jpg", 
//               count: 45,
//               description: "Strong and aromatic tea leaves",
//               category: "Grocery"
//             },
//             { 
//               id: 8, 
//               name: "Coffee", 
//               image: "https://m.media-amazon.com/images/I/81iYHTgo8jL._AC_SL1500_.jpg", 
//               count: 30,
//               description: "Rich and smooth instant coffee",
//               category: "Grocery"
//             },
//             { 
//               id: 9, 
//               name: "Spices Pack", 
//               image: "https://m.media-amazon.com/images/I/91J+Ls8vTwL._AC_SL1500_.jpg", 
//               count: 55,
//               description: "Assorted Indian spices including turmeric, cumin, coriander",
//               category: "Grocery"
//             },
//             { 
//               id: 10, 
//               name: "Dry Fruits", 
//               image: "https://m.media-amazon.com/images/I/81d1XcrX5WL._AC_SL1500_.jpg", 
//               count: 25,
//               description: "Premium quality almonds, cashews, and raisins",
//               category: "Grocery"
//             },
//                 { 
//                   "id": 11, 
//                   "name": "Smartphone", 
//                   "image": "https://m.media-amazon.com/images/I/71ZDY57yTQL._AC_SL1500_.jpg", 
//                   "count": 200,
//                   "description": "Latest 5G smartphone with high-resolution camera",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 12, 
//                   "name": "Laptop", 
//                   "image": "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_SL1500_.jpg", 
//                   "count": 150,
//                   "description": "High-performance laptop for work and gaming",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 13, 
//                   "name": "Smart TV", 
//                   "image": "https://m.media-amazon.com/images/I/81ELkpD5F5L._AC_SL1500_.jpg", 
//                   "count": 90,
//                   "description": "Ultra HD 4K Smart TV with voice control",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 14, 
//                   "name": "Wireless Earbuds", 
//                   "image": "https://m.media-amazon.com/images/I/61bhFYYGM2L._AC_SL1500_.jpg", 
//                   "count": 300,
//                   "description": "Noise-canceling Bluetooth earbuds with deep bass",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 15, 
//                   "name": "Smartwatch", 
//                   "image": "https://m.media-amazon.com/images/I/71wnvHqXbBL._AC_SL1500_.jpg", 
//                   "count": 120,
//                   "description": "Fitness tracking smartwatch with heart rate monitor",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 16, 
//                   "name": "Gaming Console", 
//                   "image": "https://m.media-amazon.com/images/I/61n59naYQwL._AC_SL1500_.jpg", 
//                   "count": 80,
//                   "description": "Next-gen gaming console with immersive graphics",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 17, 
//                   "name": "Bluetooth Speaker", 
//                   "image": "https://m.media-amazon.com/images/I/71Qj6BGsT4L._AC_SL1500_.jpg", 
//                   "count": 250,
//                   "description": "Portable waterproof Bluetooth speaker with deep bass",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 18, 
//                   "name": "Tablet", 
//                   "image": "https://m.media-amazon.com/images/I/71sF84O7VPL._AC_SL1500_.jpg", 
//                   "count": 110,
//                   "description": "High-performance tablet with stylus support",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 19, 
//                   "name": "Power Bank", 
//                   "image": "https://m.media-amazon.com/images/I/71xb2xkN5qL._AC_SL1500_.jpg", 
//                   "count": 180,
//                   "description": "Fast-charging power bank with 20,000mAh capacity",
//                   "category": "Electronic"
//                 },
//                 { 
//                   "id": 20, 
//                   "name": "DSLR Camera", 
//                   "image": "https://m.media-amazon.com/images/I/81zbU0ZBMbL._AC_SL1500_.jpg", 
//                   "count": 60,
//                   "description": "Professional DSLR camera with high-resolution sensor",
//                   "category": "Electronic"
//                 },

//                     { 
//                       "id": 21, 
//                       "name": "Men's T-Shirt", 
//                       "image": "https://m.media-amazon.com/images/I/71UwSHSZRnL._AC_SL1500_.jpg", 
//                       "count": 300,
//                       "description": "Cotton round-neck T-shirt for casual wear",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 22, 
//                       "name": "Women's Dress", 
//                       "image": "https://m.media-amazon.com/images/I/71sziCfXfHL._AC_SL1500_.jpg", 
//                       "count": 150,
//                       "description": "Elegant floral print maxi dress",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 23, 
//                       "name": "Sneakers", 
//                       "image": "https://m.media-amazon.com/images/I/71LQehiRJyL._AC_SL1500_.jpg", 
//                       "count": 200,
//                       "description": "Comfortable running shoes with breathable fabric",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 24, 
//                       "name": "Leather Wallet", 
//                       "image": "https://m.media-amazon.com/images/I/71U0yAD6B4L._AC_SL1500_.jpg", 
//                       "count": 180,
//                       "description": "Premium leather wallet with multiple compartments",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 25, 
//                       "name": "Sunglasses", 
//                       "image": "https://m.media-amazon.com/images/I/71Q3nX87FVL._AC_SL1500_.jpg", 
//                       "count": 220,
//                       "description": "UV-protected stylish sunglasses",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 26, 
//                       "name": "Wristwatch", 
//                       "image": "https://m.media-amazon.com/images/I/71+zjNKXnaL._AC_SL1500_.jpg", 
//                       "count": 140,
//                       "description": "Luxury stainless steel analog watch",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 27, 
//                       "name": "Backpack", 
//                       "image": "https://m.media-amazon.com/images/I/81l2SInWETL._AC_SL1500_.jpg", 
//                       "count": 160,
//                       "description": "Durable travel backpack with multiple compartments",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 28, 
//                       "name": "Jeans", 
//                       "image": "https://m.media-amazon.com/images/I/71CllV7xRyL._AC_SL1500_.jpg", 
//                       "count": 190,
//                       "description": "Slim-fit stretchable denim jeans",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 29, 
//                       "name": "Handbag", 
//                       "image": "https://m.media-amazon.com/images/I/71yXShgxvpL._AC_SL1500_.jpg", 
//                       "count": 170,
//                       "description": "Stylish leather handbag for women",
//                       "category": "Fashion"
//                     },
//                     { 
//                       "id": 30, 
//                       "name": "Jacket", 
//                       "image": "https://m.media-amazon.com/images/I/81E+nMiFgxL._AC_SL1500_.jpg", 
//                       "count": 130,
//                       "description": "Warm and comfortable winter jacket",
//                       "category": "Fashion"
//                     },

//                         { 
//                           "id": 31, 
//                           "name": "Face Cream", 
//                           "image": "https://m.media-amazon.com/images/I/61pFJpPbhNL._AC_SL1500_.jpg", 
//                           "count": 200,
//                           "description": "Hydrating and anti-aging face cream",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 32, 
//                           "name": "Lipstick Set", 
//                           "image": "https://m.media-amazon.com/images/I/71nyn4QjjML._AC_SL1500_.jpg", 
//                           "count": 150,
//                           "description": "Matte and long-lasting lipstick shades",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 33, 
//                           "name": "Perfume", 
//                           "image": "https://m.media-amazon.com/images/I/71uWlZT1YGL._AC_SL1500_.jpg", 
//                           "count": 180,
//                           "description": "Luxury fragrance for men and women",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 34, 
//                           "name": "Shampoo", 
//                           "image": "https://m.media-amazon.com/images/I/71iQLQ8XWWL._AC_SL1500_.jpg", 
//                           "count": 220,
//                           "description": "Nourishing shampoo for silky smooth hair",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 35, 
//                           "name": "Conditioner", 
//                           "image": "https://m.media-amazon.com/images/I/61Nux6ZLOQL._AC_SL1500_.jpg", 
//                           "count": 170,
//                           "description": "Deep conditioning formula for hair repair",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 36, 
//                           "name": "Foundation", 
//                           "image": "https://m.media-amazon.com/images/I/61FMYBri-dL._AC_SL1500_.jpg", 
//                           "count": 140,
//                           "description": "Full-coverage liquid foundation for all skin types",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 37, 
//                           "name": "Body Lotion", 
//                           "image": "https://m.media-amazon.com/images/I/71OGwo+czsL._AC_SL1500_.jpg", 
//                           "count": 190,
//                           "description": "Moisturizing body lotion with shea butter",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 38, 
//                           "name": "Makeup Brush Set", 
//                           "image": "https://m.media-amazon.com/images/I/71x+YxZfR6L._AC_SL1500_.jpg", 
//                           "count": 130,
//                           "description": "Complete makeup brush set for professional use",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 39, 
//                           "name": "Face Mask", 
//                           "image": "https://m.media-amazon.com/images/I/81bPce5NTGL._AC_SL1500_.jpg", 
//                           "count": 160,
//                           "description": "Detoxifying clay mask for deep cleansing",
//                           "category": "Beauty"
//                         },
//                         { 
//                           "id": 40, 
//                           "name": "Nail Polish Set", 
//                           "image": "https://m.media-amazon.com/images/I/71SDJd8CUbL._AC_SL1500_.jpg", 
//                           "count": 120,
//                           "description": "Glossy and quick-dry nail polish set",
//                           "category": "Beauty"
//                         }       
//  ]
    



//Apis--------------

app.get('/api/product', (req, res)=>{
  res.json(Product)
})
// app.get('/api/product',authmiddleware, (req, res)=>{
//     res.json(Product)
// })

app.get('/api/productdetails', (req, res)=>{
    res.json(Productdetails)
})


//apis----------------
app.use('/api/user', UserRouter)
app.use('/api/productdetails', ProductdetailsRouter)





//Listening--------------------
app.listen(process.env.PORT, ()=>{
    console.log(`Server is run on........${process.env.PORT}`)
})