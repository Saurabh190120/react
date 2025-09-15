import React from "react";
import Page2 from "./page2";
import Page1 from './Page1';
import {Link}from 'react-router-dom'
import Updatedetail from "./Updatedetail";
const Nav=()=>{
    return( <>
      <nav>  
        <div className="logo">LOGO</div>
        <ul>
            <li><Link to={"/page1"}>Signup</Link></li>
            <li><Link to={"/page2"}>Page2</Link></li>
            <li><Link to={"/contact"}>Contact</Link></li>
            <li><Link to={"/gallary"}>Gallary</Link></li>
            <li><Link to={"/about"}>About</Link></li>
            <li><Link to={"/fake"}>fake</Link></li>
            <li><Link to={'/update'}>update</Link></li>

        </ul>
      </nav> 


       

       

     

      </>
     
    )
}

export default Nav