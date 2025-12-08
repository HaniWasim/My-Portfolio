// import React from 'react'
// import logo from "../../assets/HAni_logo.png";
// import "./Navbar.css"
// function Navbar() {
//   return (
//     <div className='divv'>
//        <div className='nav_img'><img src={logo} alt="" /></div>
//        <ul>
//         <li>Home</li>
//         <li>Education</li>
//         <li>Skills</li>
//         <li>Projects</li>
//         <li>Experience</li>
//         <li>Co Curricular Activities</li>
//         <li>Hire Me</li>
//        </ul>
//     </div>
//   )
// }

// export default Navbar









import React, { useEffect, useState } from "react";
import "./navbar.css";
// import logo from "../../assets/logo.png";
import menu from "../../assets/menu-icon.png";
import logo from "../../assets/HAni_logo.png";

import { Link } from "react-scroll";
function Navbar() {
  const [Sticky, setSticky] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 30 ? setSticky(true) : setSticky(false);
    },[]);
  });
const [MobileMenu, setMobileMenu] = useState(false)
const Togglemenu=()=>{
MobileMenu?setMobileMenu(false):setMobileMenu(true)
}
  return (
    <nav className={`container ${Sticky?'dark_nav':''}` }>
      <img src={logo} alt="logo of web" className="logo" />
      <ul className={MobileMenu?"":' hide_menu'}>
        <li><Link className="links" to='Flex_Abt' smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link className="links" to='Edu_main' smooth={true} offset={-160} duration={500}>Education</Link></li>
        <li><Link className="links" to='Backgrond_Skills' smooth={true} offset={-130} duration={500}>Skills</Link></li>
        <li><Link className="links" to='ProjectsMain' smooth={true} offset={-120} duration={500}>Projects</Link></li>
        <li><Link className="links" to='co-container' smooth={true} offset={-100 } duration={500}>Co-Curricular Act.</Link></li>
        <li><Link className="links" to='Experience' smooth={true} offset={-100 } duration={500}>Experience</Link></li>

        <li>
          {/* {" "} */}
          <Link className="btn" to='Contact' smooth={true} offset={0} duration={500}>Contact Me</Link>
        
        </li>
      </ul>
      <span className="menuBox">

      <img  src={menu} alt="" className="menu" onClick={Togglemenu} />
      </span>
    </nav>
  );
}

export default Navbar;