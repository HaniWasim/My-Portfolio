import React from "react";
import"./Experience.css"
import {
  FaMedal,
} from "react-icons/fa";
function Experience() {
  const Experiences = [
    {
      icon: <FaMedal size={40} color="rgba(104, 4, 4, 0.91)"/>,
      Tittle: "Website Development Competition",
      Desc: (
        <>
        I've Taken part in Web DEv Competition By SMIT(Sylani Mass I.T Training ) And got <span className="Span_red">1st Position</span>
        </>
      ),
    },
  ];
  return (
    <div className="Background Experience">
      <h1 className="Grad_Heading"> Experiences</h1>
      <div className="mainCard">
        {Experiences.map((item, index) => (
          <div className="innerCard ExpInner">
            <div className="co-icon icon">{item.icon}</div>
            <h3 className="cardHeadings">{item.Tittle}</h3>
          <p className="cardDesc">  {item.Desc} </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
