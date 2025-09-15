import { useEffect } from 'react'
import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import {fetchProducts} from './productSlice'
const productList = () => {
    const dispatch = useDispatch();
    const {iteams, loading,error}=useSelector((state)=>state.products)
    console.log(iteams)
    useEffect(()=>{
        dispatch(fetchProducts)
    },[dispatch])
    if (loading) return <h1>loading.........</h1>
    if (error)   return <h1>error:{error}</h1>
  return (
   <>
    <h1>data from store</h1>
   { iteams.map((products)=>(
        <>
        <h1>id:{products.id}</h1>
         </>
    ))
}
   
   </>
  )
}

export default productList