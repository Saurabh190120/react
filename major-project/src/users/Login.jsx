import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const Login = () => {
  let navigate=useNavigate();
      const[userdata,setuserdata]=useState([])
      const API_URL='http://localhost:3000/user'

        // fetch data start 
        const fetchdata=async()=>{
          let response=await axios.get(API_URL)
            setuserdata(response.data)
        }
        // fetch data end
   
         useEffect(()=>{
     fetchdata()
   },[])

      const[formdata,setformdata]=useState({
    email:"",
   
    password:""
  });
        /// handle singup start

        const handllogin=async(e)=>{
          e.preventDefault();

    try {
      if(userdata.find((e)=>e.email==formdata.email && e.password==formdata.password)){
        //alert("login successfully")
        toast.success("successfull login",{
          position:'top-center',
          theme:'dark'
        })
        navigate('/')
         return
      }
      else{
          toast.warning("Wrong input",{
          position:'top-center',
          theme:'dark'
        })
                
      }
      
    } catch (error) {
      alert("url band hai",error)
    }

  }
        //handle signup end

  
     
     //  handle change start
    
  const handlechange=(e)=>{
    const{name,value}=e.target;
    setformdata((prev)=>(
      {...prev,
        [name]:value
      }
    ))}
    // handle change end

  return (
   <>
   <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-600 to-purple-500">
   <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
  <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
    Welcome Back
  </h2>
  <form className="space-y-4" onSubmit={handllogin}>
    <input
      type="email"
      placeholder="Email"
       name='email' value={formdata.email} onChange={handlechange}
      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
    />
    <input
      type="password"
      placeholder="Password"
       name='password'
      value={formdata.password} onChange={handlechange}
      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
    />
    <button className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition">
      Log In
    </button>
  </form>
  <p className="mt-4 text-center text-sm text-gray-600">
    Don't have an account?
    <a href="signup" className="text-indigo-600 hover:underline">
      Sign Up
    </a>
  </p>
</div>
</div>

   </>
  )
}

export default Login