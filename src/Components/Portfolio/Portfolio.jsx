import React from 'react'
import './Portfolio.css'
import revive from '../../assets/photos/Revive.jpg'
import voeux from '../../assets/photos/Voeux.jpg'
import kingz from '../../assets/photos/The Kingz.jpg'
import unifresh from '../../assets/photos/Unifresh.jpg'
import re_wd from '../../assets/photos/re-wd.png'
import re_star from '../../assets/photos/re-star.png'
import re_aws from '../../assets/photos/re-aws.png'
import re_w from '../../assets/photos/re-w.png'

const Portfolio = () => {
  return (
    <>
     <p className="port-p1">Projects We've Deliverd</p>
     <span className="port-span1">Over the past 10 years, we have designed and built a wide range of high--quality products from scratch. Our team has finished <br />various web and mobile apps related to various spheres including e-learning, healthcare, e-commerce, advertising, augmented <br /> reality, action sports, finance and sharing economy.</span>
      
      <div className="portfolio-container">
        <div className="port-revive">

      <div className="port-div1">
        <p className='revive-p1'>INDUSTRY</p>
        <p className='revive-p2'>REVIVE</p>
        <p className='revive-p3'>Revive Beauty Salon & Institute</p>
        <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='revive-p4'>WEB DEVELOPMENT</p>
        </p>

         <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='revive-p4'>QUALITY ASSURANCE</p>
        </p>
           <div className="re-imgs">
            <img src={re_star} alt="" style={{ height:'41px', width:'50px' ,marginLeft:'-80px'}} />
            <img src={re_aws} alt="" style={{ height:'41px', width:'55px' ,marginLeft:'80px'}} />
           </div>
      </div>

 <img src={revive} alt=""className='reviveimg' />
       
 </div>


      <div className="port-voeux">

      <div className="port-div2">
        <p className='voeux-p1'>INDUSTRY</p>
        <p className='voeux-p2'>Voeux</p>
        <p className='voeux-p3'>Natural Skin Care</p>
        <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='voeux-p4'>WEB DEVELOPMENT</p>
        </p>

         <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='voeux-p4'>QUALITY ASSURANCE</p>
        </p>
           <div className="vo-imgs">
            <img src={re_w} alt="" style={{ height:'41px', width:'50px' ,marginLeft:'-80px'}} />
            <img src={re_aws} alt="" style={{ height:'41px', width:'55px' ,marginLeft:'80px'}} />
           </div>
      </div>

 <img src={voeux} alt=""className='voeuximg' />
       
       
        </div>

       
               <div className="port-revive">

      <div className="port-div1">
        <p className='revive-p1'>INDUSTRY</p>
        <p className='revive-p2'>KINGZ</p>
        <p className='revive-p3'>Ecommerce Website</p>
        <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='revive-p4'>WEB DEVELOPMENT</p>
        </p>

         <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='revive-p4'>QUALITY ASSURANCE</p>
        </p>
           <div className="re-imgs">
            <img src={re_w} alt="" style={{ height:'41px', width:'50px' ,marginLeft:'-80px'}} />
            <img src={re_aws} alt="" style={{ height:'41px', width:'55px' ,marginLeft:'80px'}} />
           </div>
      </div>

 <img src={kingz} alt=""className='reviveimg' />
       
 </div>


      <div className="port-voeux">

      <div className="port-div2">
        <p className='voeux-p1'>INDUSTRY</p>
        <p className='voeux-p2'>Unifresh</p>
        <p className='voeux-p3'>Fruit and Vegetable Retail Store</p>
        <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='voeux-p4'>WEB DEVELOPMENT</p>
        </p>

         <p style={{display:'flex' , gap:'10px', height:'36px', width:'100px'}}>
          <img src={re_wd} alt="" style={{ height:'36px', width:'40px' ,marginLeft:'-155px'}}/>
          
          <p className='voeux-p4'>QUALITY ASSURANCE</p>
        </p>
           <div className="vo-imgs">
           <img src={re_star} alt="" style={{ height:'41px', width:'50px' ,marginLeft:'-80px'}} />
            <img src={re_aws} alt="" style={{ height:'41px', width:'55px' ,marginLeft:'80px'}} />
           </div>
      </div>

 <img src={unifresh} alt=""className='voeuximg' />
       
       
        </div>


      </div>
    </>
  )
}

export default Portfolio