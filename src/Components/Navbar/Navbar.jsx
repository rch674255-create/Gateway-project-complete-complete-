import React from 'react'
import navlogo from '../../assets/photos/navlogo.png'
import { Link } from 'react-router-dom'
import './Navbar.css'
import Home from '../Home/Home'
import Services from '../Services/Services'
const Navbar = () => {
  return (
    <>
       <div className='nav'>
      <img src={navlogo} alt="" className='navlogo' />
      <ul className='nav-ul'>
        <li className='nav-li'><Link className='nav-a' to='./'>Home</Link></li>
        <li className='nav-li'><Link className='nav-a' to='./services'>Services</Link></li>
        <li className='nav-li'><Link className='nav-a' to='./about'>About Us</Link></li>
        <li className='nav-li'><Link className='nav-a' to='./portfolio'>portfolio</Link></li>
      </ul>
      <button className="navbutton"><Link className='nav-a-b' to='./contact'>Contact &nbsp;Us</Link></button>
      </div>
      <hr className='nav-hr' />
        
    </>
  )
}

export default Navbar
