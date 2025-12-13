// import React from "react";
// import "./About.css";
// function About() {
//   return (
//     <div className="About">
//       <div className="about_text">
//         <span>
//           Hi I'm Muhammad Hani Waseem - I build custom and user friendly
//           websites
//         </span>
//       </div>
//       <div className="Abt_txt">
//         I’m a Front-End Developer with hands-on experience in building modern
//         web applications using React, JavaScript, and UI frameworks. I enjoy
//         creating clean interfaces, smooth interactions, and well-structured
//         code. I approach every project with a focus on performance, clarity, and
//         user experience. Right now, I’m expanding my skill set, working on
//         real-world projects, and aiming to join a team where I can build
//         meaningful products and continue growing as a developer.
//       </div>
//     </div>
//   );
// }

// export default About;

import React from "react";
import boy from "../../assets/coder_boy.jpg";
import itachi from "../../assets/uchyha.jpg";

import "./About.css";
function About() {
  return (
    <div className="Flex_Abt">
      <div>
        <img src={itachi} alt="" />
      </div>
      <div className="abt_name">
        <ul>
          <li>
            Hi , I'm <span>Muhammad Hani Waseem</span>
          </li>
          <li>
            Aspiring <span>Computer Engineer</span>
          </li>
        </ul>
        <div className="Abt_para">
          I’m Hani Waseem, currently doing my BE in Computer Engineeringfrom Sir Syed University (SSUET). I’m
          passionate about technology, creativity, and building meaningful
          projects. I enjoy learning new tools, exploring ideas, and improving
          my skills every day. My goal is to grow as an engineer and create work
          that truly represents me. This portfolio is a glimpse of my journey
          and what I’m working towards
        </div>
      </div>
    </div>
  );
}

export default About;
