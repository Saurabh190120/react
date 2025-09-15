import React from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import '../mycss/style.css';
const Fake = () => {
  let [product,setproduct]=useState([]);
     const API_URL='http://localhost:3002/user'
     const fetchdata=async()=>{
    try {
        let responce=await axios.get(API_URL)
        setproduct(responce.data)
    } catch (error) {
        console.log(error)
    }
} 
   useEffect(()=>{
     
  fetchdata()
   },[])
//console.log(product)



//update funtion end


  return (
  //  <>  
  
  //  <h1>our product</h1>
  //  { product.map((e,i)=>(<>
  //   <img src={e.image} alt="" height="200px" width="200px" />
  //   <p>{e.description.substr(0,100)}</p>
  //   </>
  //  ))}
  //  </>
  <>
  <h1>Our Products</h1>
<div className="product-container">
  {product.map((e, i) => (
    <div className="product-card" key={i}>
      <img src={e.image} alt="product" />
       <p>{e.price}</p>
      <p>{e.description.substr(0, 100)}...</p>
    </div>
  ))}
</div>
 </>
  )
  
}

export default Fake