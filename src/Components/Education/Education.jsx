// import React from "react";
// import "./Education.css";
// function Education() {
//   return (
//     <div>
//       <h1 className="EDUhead">Education</h1>
//       <div className="flex_cont">
//         <div>
//           <ul>
//             <li>Trueman School System</li>
//             <li>Matriculation in Computer Science</li>
//             <li>Grade: A-1 grade with 86.7% </li>
//             <li>
//               Activities and societies: I have participated in various
//               co-curricular activities during my school years — including
//               Spelling Bee competitions (where I secured 1st position), Karate,
//               and Debate competitions (where I also won 1st prize). I was
//               honored with a Gold Medal for achieving A1 grade in my SSC exams
//               and had the privilege of serving as the Head Boy of my school.
//             </li>
//           </ul>
//         </div>
//         <div>
//           <ul>
//             <li>DJ Sindh Government Science College</li>
//             <li>Intermediate in Computer science , Computer Science </li>
//             <li>2023-2025</li>
//             <li>Grade: A-1 grade with 80.6%</li>
//           </ul>
//         </div>
//         <div>
//           {" "}
//           <ul>
//             <li>Sir Syed University of Engineering & Technology (SSUET)</li>
//             <li>
//               Bachelor of Computer Engineering-BECE, Computer Engineering{" "}
//             </li>
//             <li>Oct 2025 - 2028</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Education;

import React from "react";
import "./Education.css";
function Education() {
  return (
    <div className="Edu_main Background">
      <h1 className="Grad_Heading">Education</h1>
      <div className="mainCard mainColor">
        <div className="card_1 innerCard">
          <h3>Matriculation</h3>
          <ul>
            <li>School : Trueman school System</li>
            <li>Grade : <span className="Span_red">A-1</span> Grade with <span className="Span_red">86.7%</span></li>
          </ul>
        </div>
        <div className="card_2 innerCard">
          {" "}
          <h3>Intermediate</h3>
          <ul>
            <li>College : DJ Sindh Govt. Science College</li>
            <li>Grade: <span className="Span_red">A-1</span> grade with <span className="Span_red">80.6%</span></li>
          </ul>
        </div>
        <div className="card_3 innerCard">
          {" "}
          <h3>Bachelor of Computer Engineering</h3>
          <ul>

          <li>Sir Syed University of Engineering & Technology (SSUET)</li>
          <li>
            Bachelor of Computer Engineering-BECE, Computer Engineering 
          </li>
          <li>Oct 2025 - 2028</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Education;
