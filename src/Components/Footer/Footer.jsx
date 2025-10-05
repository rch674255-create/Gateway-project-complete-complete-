import React from 'react'
import './Footer.css'
import footerlogo from '../../assets/photos/footerlogo.png'
import usa from '../../assets/photos/USA Flag.jpg'
import uk from '../../assets/photos/UK Flag.jpg'
import canada from '../../assets/photos/CANADA Flag.jpg'

const Footer = () => {
  return (
    <>
      <div className='footer-parent'>

       <div className="adiv1">
        <p  style={{marginLeft:'-2px',fontSize:'20px'}}> <b>COMPANY</b></p>
        <a className='footer-a'>About Us</a>
        <a className='footer-a'>Why Choose Us</a>
        <a className='footer-a'>Team</a>
        <a className='footer-a'>Pricing & Plans</a>
        <a className='footer-a'>Contacts</a>
        <a className='footer-a'>Investors</a>
       </div>
      

 <div className="adiv2">
       <p  style={{marginLeft:'-2px',fontSize:'20px'}}> <b>SERVICES</b></p>
        <a className='footer-a'>Web Design & Development</a>
        <a className='footer-a'>Why Choose Us</a>
        <a className='footer-a'>Specialized SEO Services</a>
        <a className='footer-a'>Specialized Social Services</a>
        <a className='footer-a'>Specialized Graphics Services</a>
        <a className='footer-a'>Investors</a>
       </div>
      
 <div className="adiv3">
       <p  style={{marginLeft:'-2px',fontSize:'20px'}}> <b>RESOURCES</b></p>
        <a className='footer-a'>Portfolio</a>
        <a className='footer-a'>Terms of Services</a>
        <a className='footer-a'>Help & FAQ</a>
        <a className='footer-a'>Contact Us</a>
        <a className='footer-a'>Site map</a> 
         
         <button className="footer-button">Follow Us </button>
         <img src={footerlogo} alt="" style={{height:'60px',width:'240px', marginLeft:'-10px'}} />


         
       </div>
      </div>

      <div className="flagparent">

<div className='flags'>
  
<div className='flag1'>
<img className="usa" src={usa} alt=""  />
<p> <b>USA :</b> <br />1st Avenue, SW, Hickory,NC, USA<br /> Email: info@thedigitalimpacts.com</p>
</div>

<div className='flag1'>
<img src={uk} alt="" className='uk' />
<p><b>UK :</b> <br />Oldham Greater Manchester, United Kingdom <br />Email: info@thedigitalimpacts.com

</p>
  
</div>

<div className='flag1'>
<img src={canada} alt="" className='canada' />
<p><b>CANADA :</b> <br />92 Avenue, Surrey, BC, Canada  <br />Email: info@thedigitalimpacts.com</p>
  
</div>

</div>

<hr className='footer-hr'/>
<p className="p1">Copyright © 2022 The Digital Impacts. All rights reserved</p>
      </div>
    </>
  )
}

export default Footer