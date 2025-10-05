import React from 'react'
import phone from '../../Assets//photos/phone.png'
import message from '../../Assets//photos/message.png'

import './Contact.css'
const Contact = () => {
  return (
    <>
    
      <p className='con-p1'>Feel Free To <span className='con-span1'>Contact</span> Us By Submitting <br /><span className='con-span1'> Form Or Contact Live Support</span></p>

      <div className="con-parent">


<iframe src="https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK"
    style={{ width: "700px", height: "350px", marginLeft:'10px', marginTop:'0px', border: 0 }}></iframe>


          
    
    <div className="con-child2">
        <hr className='con-hr1'/>
        
        <div className="inputs">
          <p className='input-p' htmlFor="">Name</p>
          <input type="text" placeholder='your name'  />

            <p className='input-p' htmlFor="">Surname</p>
          <input type="text" placeholder='your surname'  />

            <p className='input-p' htmlFor="">Email</p>
          <input type="text" placeholder='your email address'  />

            <p className='input-p' htmlFor="">Contact Number</p>
          <input type="text" placeholder='123-45-678'  />


        </div>
          <button className='buttonsubmit'>Submit</button>
          <hr  className='con-hr2'/>

    </div>
    

      </div>
     <div style={{display:'flex', gap:'0px', position:'relative', top:'-60px'}}>
       <div className="con-child1">
      <div style={{display:'flex' , gap:'30px'}}>
<img src={phone} alt="" className="con-phone" />

  <p style={{fontSize:'15px', fontWeight:'600', marginTop:' -10px'}}> <b>+447424997026</b></p>  
</div>
      <p style={{fontSize:'15px', fontWeight:'600', marginTop:' -10px', marginLeft:'225px'}}> <b>+447424997026</b></p>
    </div>

    <div style={{display:'flex',gap: '30px', position:'relative', top:'-20px', zIndex:'-1', left:'40px'
    }}>
      <img src={message} alt="" className='con-message' />
      <p style={{fontSize:'15px', fontWeight:'600', position:'relative', top:'-7px'}}> <b>info@thedigitalimpacts.com</b></p>
    </div>
     </div>
     <div className="lets">
        <hr className="con-hr3" />
        <p className="lets-p1">Let’s Work Together</p>
        <p className="lets-p2">Driving your business forward with strong marketing strategies <br />Get a free consultation to make this happen!</p>

        <center><button className="con-connect">Connect</button></center>
     </div>
    </>
  )
}

export default Contact