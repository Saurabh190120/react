import React from "react";
import "./style.css"
import Footer from "./Footer"
import {Link}from 'react-router-dom'
const Nav=()=>{
    return( <>
      <nav>  
        <div className="logo">LOGO</div>
        <ul>
            <li><Link to={"/"}>home</Link></li>
            <li><Link to={"/services"}>Services</Link></li>
            <li><Link to={"/contact"}>Contact</Link></li>
            <li><Link to={"/gallary"}>Gallary</Link></li>
            <li><Link to={"/about"}>About</Link></li>
        

        </ul>
      </nav> 


       

       

     

      </>
     
    )
}

export default Nav