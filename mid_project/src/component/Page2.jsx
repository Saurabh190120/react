import React from 'react'
 import { useState } from 'react'
 import '../mycss/style.css'

const Page2 = () => {
    const[formdata,updateformdata]=useState({
        name:"",
        email:"@gmail.com"
      
    })


    const handlechange=(e)=>{
    const { name,value}=e.target;
    updateformdata((prev)=>({
      ...prev ,
      [name]:value
    }))
  }
 
  return (
 <>
  <h1>this usestate useeeffect class and json server class</h1>
  <form action="">


    <input type="text"  name='name' value={formdata.name} onChange={handlechange}/> <br />
     <input type="text"  name='email' value={formdata.email} onChange={handlechange}/>

  </form>

  <h1>your name:{formdata.name}</h1>
  <h1>your name:{formdata.email}</h1>
 
 
 </>
  )
}

export default Page2