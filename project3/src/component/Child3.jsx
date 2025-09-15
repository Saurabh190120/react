import React from 'react'
import { useContext } from 'react'
import { myprovider } from '../App'
const Child3 = () => {
    const name =useContext(myprovider)
  
  return (
    <>
  { 
    name.map((v)=>(<>
      <h1>{v.id}</h1>
     <p>{v.title}</p>
     <img src={v.image} alt="" height='100px'/>
     </>
    ))
   
  }
  </>
  )
}
export default Child3