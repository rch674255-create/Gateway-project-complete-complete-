import React from 'react'
import dm from '../../assets/photos/dm-logo.png'
import wd from '../../assets/photos/wd-logo.png'
import gd from '../../assets/photos/gd-logo.png'
import cw from '../../assets/photos/cw-logo.png'
import seo from '../../assets/photos/seo-logo.png'
import es from '../../assets/photos/Estate.jpg'
import co from '../../assets/photos/Commerce.jpg'
import ed from '../../assets/photos/Education.jpg'
import ho from '../../assets/photos/Hospitality.jpg'
import he from '../../assets/photos/Health-Care.jpg'
import fi from '../../assets/photos/Fintech.jpg'
import './Services.css'
const Services = () => {
  return (
    <>
      <div style={{display:'flex',  justifyContent:'center'}}>
       <p className='ser-p1'>We</p><p className='ser-p2'>Provide</p><p className="ser-p1">The Best</p>
      </div>
      <div style={{display:'flex',gap:'5px',  justifyContent:'center'}}>
       <p className="ser-p4">Services With </p><p className="ser-p5">Our</p>
       </div>
       <p className="ser-p5">Developers</p>

       <div className='ser-parent'>


        <div className='ser-div1'>
       <hr className="ser-hr1" />
 
         <p className="ser-div1p">Digital Marketing</p>
         <img src={dm} alt="" style={{marginLeft:'125px',marginTop:'-10px', height:'40px', width:'45px'}} />
 <p className="ser-div1p2">The<span style={{color:'#0796D6'}}> Digital Impacts </span> have <br />  compiled a list of the best <br /> digital marketing companies in <br /> the world.</p>
       <hr className="ser-hr2" />

        </div>

        <div className='ser-div2'>
       <hr className="ser-hr1" />
         <p className="ser-div1p">Web Development</p>
         <img src={wd} alt="" style={{marginLeft:'125px',marginTop:'-10px', height:'40px', width:'45px'}} />
         <p className="ser-div1p2">Web design services comprise <br /> the process of user interface <br /><span style={{color:'#0796D6'}}>(UI) </span> and user experience<span style={{color:'#0796D6'}}> (UX) </span><br />design of any web-based <br />solution.</p>

       <hr className="ser-hr3" />
        </div>

        <div className='ser-div3'>
       <hr className="ser-hr1" />
       <p className="ser-div1p">Graphic Designing</p>
         <img src={gd} alt="" style={{marginLeft:'125px',marginTop:'-10px', height:'40px', width:'45px'}} />
           <p className="ser-div1p2">Create visual concepts to <br /> communicate ideas that <br />inspire and captivate <br />consumers, creative thinking,<br /> an aptitude towards art and <br /> design</p>

       <hr className="ser-hr4" />
        </div>
        

       </div>
       <br /><br />
       <div className='ser-parent'>


        <div className='ser-div1'>
       <hr className="ser-hr1" />
 
         <p className="ser-div1p">Content Writter</p>
         <img src={cw} alt="" style={{marginLeft:'125px',marginTop:'-10px', height:'40px', width:'45px'}} />
 <p className="ser-div1p2"> That <span style={{color:'#0796D6'}}> contant </span> can include blog <br /> posts, video or podcast scripts, <br /> ebooks or whitepapers, press <br /> releases, product category <br /> descriptions, landing page or <br />social media</p>
       <hr className="ser-hr5" />

        </div>

        <div className='ser-div2'>
       <hr className="ser-hr1" />
         <p className="ser-div1p">S E O</p>
         <img src={seo} alt="" style={{marginLeft:'125px',marginTop:'-10px', height:'40px', width:'45px'}} />
         <p className="ser-div1p2">Help search engines find, <br /> crawl, and index your content <br />efficiently. The website can <br /> become easily findable, more <br />relevant and popular towards <br />user search querie.</p>

       <hr className="ser-hr6" />
        </div>
        </div>
        <br />
        <br />
           <span className="ser-span1">Industries We</span> <br />
           <span className="ser-span2">Work With</span>
           <p className="ser-spanp2">We work as a technology partner for various industries <br />Our expertise can be applied to the specific demands <br />and nuances in your industry</p>



           <div className="ser-parentdiv2">

           <div style={{display:'flex', flexDirection:'column'}}>

       

                  <div style={{display:'flex', gap:'212px', justifyContent:'center ', alignItems:'center'}}>
            <p><img src={es} alt="" style={{height:'217px', width:'202px'}} />  <br />
            <span style={{textAlign:'center', marginLeft:'50px'}}><b>REAL ESTATE</b></span></p>
            
            <p><img src={ed} alt="" style={{height:'207px', width:'205px'}} />  <br />
            <span style={{textAlign:'center', marginLeft:'50px'}}><b>EDUCATION</b></span></p>

           <p><img src={co} alt="" style={{height:'198px', width:'205px'}} />  <br />
            <span style={{textAlign:'center', marginLeft:'60px'}}><b>COMMERCE</b></span></p>
             </div>

                <div style={{display:'flex', gap:'217px', justifyContent:'center ', marginTop:'-10px'}}>
            <p><img src={ho} alt="" style={{height:'220px', width:'200px'}} />  <br />
            <span style={{textAlign:'center', marginLeft:'48px'}}><b>HOSPITALITY</b></span></p>
            
            <p><img src={he} alt="" style={{height:'200px', width:'200px'}} />  <br />
            <span style={{textAlign:'center', marginLeft:'45px'}}><b>HEALTHCARE</b></span></p>

            <p><img src={fi} alt="" style={{height:'200px', width:'200px'}} />  <br />
            <span style={{textAlign:'center', marginLeft:'70px'}}><b>FINTECH</b></span></p>
             </div>

 

           </div>

           </div>
    </>
  )
}

export default Services