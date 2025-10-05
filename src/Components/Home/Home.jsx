import React from 'react'

import home from '../../assets/photos/home-img.jpg'
import './Home.css'
import { Link } from 'react-router-dom'
import Services from '../Services/Services'
import About from '../About/About'
import Footer from '../Footer/Footer'
import Portfolio from '../Portfolio/Portfolio'
import Contact from '../Contact/Contact'
const Home = () => {
  return (
    <>
     <div className='homediv'>
       <img src={home} alt="" className='home-img' />
       <div className='homediv2'>
        <h1 className='home-1'>We are full Services</h1>
        <h1 className="home-2">Digital Marketing Agency</h1>
        <h1 className="home-3">Welcome to the Digital Impacts</h1>
        <hr className='home-hr' />
        <p>We partner with our clients with a team of professionals, we are able to provide <br />the best on our side. We strive to be leaders in digital marketing services worldwide <br />by revolutionizing the industry and setting new standards of professionalism and success.</p>

        <button className="homebutton">Message Us Now</button>
       </div>
     </div>
     <Services />
     <About />
     <Portfolio/>
     <Contact />
     <Footer />
    </>
  )
}

export default Home