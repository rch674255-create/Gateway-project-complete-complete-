import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home/Home'
import Services from './Components/Services/Services'  
import Navbar from './Components/Navbar/Navbar'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Portfolio from "./Components/Portfolio/Portfolio";


function App() {
  return (
    <>
     <Navbar />
  
     <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/services' element={<Services />}/>
      <Route  path='/about' element={<About />}/>
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/contact" element={<Contact />} />
     </Routes>
    </>
  )
}

export default App
