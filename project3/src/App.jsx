import { useState,createContext,useEffect } from 'react'
import './App.css'
import Child1 from './component/Child1'
import axios from 'axios'
const myprovider=createContext();
function App() {
    let API_URL='http://localhost:3001/user'
     const [name,setname]=useState([])
     const fetchdata=async()=>{
    try {
        let responce=await axios.get(API_URL)
        setname(responce.data)
    } catch (error) {
        console.log(error)
    }
} 
useEffect(()=>{
  fetchdata()
},[])

  // const[mobile,setmobile]=useState(123456)

  return (
    <>
     
        <h1>main compo</h1>
        {/* <myprovider.Provider value={{mobile,setmobile}}>
          <Child1 val1={name}></Child1>
        </myprovider.Provider> */}

      <myprovider.Provider value={name}>
        <Child1/>
      </myprovider.Provider>
    </>
  )
}

export default App
export {myprovider}
