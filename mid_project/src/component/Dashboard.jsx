import React from 'react'
import { useLocation } from 'react-router-dom'
import { useState } from 'react';
const Dashboard = () => {

  let location=useLocation('/Page1');
  let formdata=location.state;
        
  if(!formdata){
    return(
       <h1>"no data found"</h1>
    )
  }
  const userupdate=(id)=>{
      console.log(id)
  }
  return ( <>
    <h1>dashboard page</h1>
    <h1>{formdata.name}</h1>      
    <h1>{formdata.email}</h1>
    <h1>{formdata.mobile}</h1>
    <h1>{formdata.password}</h1>
    <button onClick={userupdate(formdata.id)}>Update</button>
   <button>Delete</button>

</>
  )
}

export default Dashboard