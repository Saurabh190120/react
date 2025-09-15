import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const Signup = () => {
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
    name:"",
    email:"",
    mobile :"" ,
    password:""
  });
        /// handle singup start

        const handlesignup=async(e)=>{
          e.preventDefault();

    try {
      if(userdata.find((e)=>e.email==formdata.email)){
        //alert("email in use")
        toast.info("email is use",{
          position:'top-center',
          theme:'dark'
        })
        
         navigate('/')
      
      }
      
      await axios.post(API_URL,formdata)
        toast.success("successfull signup",{
          position:'top-center',
          theme:'dark'
        })
      navigate('/')
      
      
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
   <div className="flex items-center justify-center min-h-screen bg-gradient-to-br  from-indigo-600 to-purple-500">
   <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
  <h2 className="text-2xl font-bold text-center text-purple-600 mb-6">
    Create an Account
  </h2>
  <form className="space-y-4" onSubmit={handlesignup}>
    <input
      type="text"
      placeholder="Full Name"
      name='name' value={formdata.name}
      onChange={handlechange}
      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
    />
    <input
      type="email"
      placeholder="Email"
      name='email' value={formdata.email} onChange={handlechange}
      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
    />
    <input
      type="text"
      placeholder="mobile"
      name='mobile'
      value={formdata.mobile} onChange={handlechange}
      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
    />
    <input
      type="password"
      placeholder="Password"
      name='password'
      value={formdata.password} onChange={handlechange}
      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
    />
    <button className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition">
      Sign Up
    </button>
  </form>
  <p className="mt-4 text-center text-sm text-gray-600">
    Already have an account?
    <a href="/" className="text-purple-600 hover:underline">
      Log In
    </a>
  </p>
</div>
</div>
    <h1>{formdata.name}</h1>
    <h1>{formdata.email}</h1>
    <h1>{formdata.mobile}</h1>
    <h1>{formdata.password}</h1>
   </>
  )
}

export default Signup