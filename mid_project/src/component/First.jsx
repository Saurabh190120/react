import React from 'react'
import { Link } from 'react-router-dom'
const First = () => {
    const display=()=>{
        document.querySelector('.first').style.display='none';
    }
  return (
    <section className='first'> 
        <h1> This is Login / sign up page </h1>
        <button className='loginbtn'><Link to={'/super'} onClick={display}>Login as Admin</Link></button>
        <button className='loginbtn'><Link to={'/nav'}  onClick={display}>Sigup as a user</Link></button>

    </section>
  )
}

export default First