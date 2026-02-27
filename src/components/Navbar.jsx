import React from 'react'
import reactLogo from "../assets/react.svg"
// import {Link} from "react-router-dom";
import {NavLink, useNavigate} from "react-router-dom";

function Navbar() {

  let navigate = useNavigate()

  return (
    <div className='navbar'>
        <img src={reactLogo} alt='logo'/>
        <ul>
            <NavLink to={'/'}><li>Home</li></NavLink>
            <NavLink to={'/products'}><li>Products</li></NavLink>
            <NavLink to={'/about'}><li>About</li></NavLink>
            <NavLink to={'/contact'}><li>Contact</li></NavLink>
            <NavLink to={'/jobs'}><li>Jobs</li></NavLink>

            {/* <Link to={'/'}><li>Home</li></Link>
            <Link to={'/products'}><li>Products</li></Link>
            <Link to={'/about'}><li>About</li></Link>
            <Link to={'/contact'}><li>Contact</li></Link> */}
        </ul>
        {/* <button onClick={()=> navigate('/contact')}>Get Started</button> */}
         <button onClick={()=> navigate('/contact', {replace:true})}>Get Started</button>
    </div>
  )
}

export default Navbar