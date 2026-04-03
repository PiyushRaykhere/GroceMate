// import React,{useState} from 'react'

// export default function login({setshowLogin}) {
 
//   let [CurrentState, setCurrentState] = useState("login")

//   return (
//     <div>
//         <form className="login-popup-container">
//         <div className="login-popup-header">
//           <h2 className="login-popup-title">{CurrentState}</h2>
//           {/* <img onClick={()=>setshowLogin(false)} src={assets.cross_icon} /> */}
//         </div>


//         <div className="login-popup-inputs">
//           {/* login */}
//           {CurrentState === "Login"? <></>: <input type="text" placeholder='User name' required /> }
//           {/* <input type="text" placeholder='Your name' required /> */}
//           <input type="email" placeholder='Your email' required />
//           <input type="password" placeholder='Password' required />
//         </div>


//         {/* Sign Up */}
//         <button  className="login-popup-button">{CurrentState === "Sign Up"?"Create account": "Login"}</button>
//         <div  className="login-popup-terms">
//           <input type="checkbox" required />
//           <p>By continuing, i agree to the terms of use & privacy policy.</p>
//         </div>


//         {/* check user is login or Sign Up */}
//         <div className="toggle-login">
//            {
//              CurrentState === "Login"
//              ?<p>Create a new account? <span onClick={()=>setCurrentState("Sign Up")}>Click here</span></p>
//              :<p>Already have an account? <span onClick={()=>setCurrentState("Login")}>Login here</span></p>
//            }
//         </div>

//       </form>
//     </div>
//   )
// }




import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function SignUp() {
  let navigate = useNavigate();
  const [formData, setFormData] = useState({
    user: '',
    email: '',
    password: '',
    profilePicture: '',
    age: ''
  });

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const Data = {
        user: formData.user,
        email: formData.email,
        password: formData.password,
        profilePicture: formData.profilePicture,
        age: formData.age,
      };

      // console.log("📤 Sending Data:", Data); // Debugging log

      let res = await axios.post("http://localhost:5600/api/user/signup", Data);
      
      console.log("✅ Signup Response:", res.data);
      navigate('/login');
    } catch (error) {
      console.error("❌ Signup Error:", error.response?.data || error.message);
      alert('An error occurred. Please try again.');
    }
  }

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md border border-gray-200"
      >
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-4">Sign Up</h2>

        <input 
          type="text" 
          name="user" 
          placeholder="Username" 
          value={formData.user} 
          onChange={handleChange} 
          className="w-full p-3 border rounded mb-2"
          required
        />
       
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={formData.email} 
          onChange={handleChange} 
          className="w-full p-3 border rounded mb-2"
          required
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Password" 
          value={formData.password} 
          onChange={handleChange} 
          className="w-full p-3 border rounded mb-2"
          required
          autoComplete="new-password"
        />
        <input 
          type="text" 
          name="profilePicture" 
          placeholder="Profile Picture URL" 
          value={formData.profilePicture} 
          onChange={handleChange} 
          className="w-full p-3 border rounded mb-2"
        />
        <input 
          type="number" 
          name="age" 
          placeholder="Age" 
          value={formData.age} 
          onChange={handleChange} 
          className="w-full p-3 border rounded mb-4"
          required
        />

        <button type="submit" className="w-full bg-indigo-600 text-white p-3 rounded hover:bg-indigo-700">
          Sign Up
        </button>
        
        <div className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 hover:text-indigo-500">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
}