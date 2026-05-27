import React from 'react'
import Navbar from './Components/Navbar'
import Center from './Components/Center'
import Home from './Pages/Home'
import About from './Pages/About'
import SocialMediaFollowers from './Components/SocialMediaFollowers;'
import Footer from './Components/Footer'
import Contact from './Components/Contact'
import WorldMap from './Components/WorldMap'
import bg from "./assets/bggg.jpg"
export default function App() {
  return (
    <div className="bg-cover bg-center h-full bg-[#DEEAF0] overflow-x-hidden"       
>
     <div className='container mx-auto'>
     <Home />
      <About />
      <SocialMediaFollowers />
      <WorldMap/>
      <Contact />

      </div>
      <Footer/>

    </div>
  )
}
