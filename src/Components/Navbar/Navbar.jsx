import React from 'react'
import logo from "../../assets/HAni_logo.png";
import "./Navbar.css"
function Navbar() {
  return (
    <div className='divv'>
       <div className='nav_img'><img src={logo} alt="" /></div>
       <ul>
        <li>Home</li>
        <li>Education</li>
        <li>Skills</li>
        <li>Projects</li>
        <li>Experience</li>
        <li>Co Curricular Activities</li>
        <li>Hire Me</li>
       </ul>
    </div>
  )
}

export default Navbar