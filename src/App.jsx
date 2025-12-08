import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import About from './Components/About/About'
import Education from './Components/Education/Education'
import Skills from './Components/Skills/Skills'
import Projects from './Components/Project'
import CoCurricular from './Components/CoCricular/coCurricular'
import Contact from './Components/ContactMe/Contact'
import Experience from './Components/Experience/Experience'
import Footer from './Components/footer'

function App() {
  return (
    <div><Navbar/>
    {/* <hr /> */}
    <About/>
    <Education/>
    <Skills/>
    <Projects/>
    <CoCurricular/>
    <Experience/>
    <Contact/>
    <Footer/>
    </div>
    
  )
}

export default App