import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import About from './Components/About/About'
import Education from './Components/Education/Education'
import Skills from './Components/Skills/Skills'
import Projects from './Components/Project'
import CoCurricular from './Components/CoCricular/coCurricular'

function App() {
  return (
    <div><Navbar/>
    {/* <hr /> */}
    <About/>
    <Education/>
    <Skills/>
    <Projects/>
    <CoCurricular/>
    </div>
    
  )
}

export default App