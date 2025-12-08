import React from "react";
import"./Experience.css"
function Experience() {
  const Experiences = [
    {
      Tittle: "Website Development Competition",
      Desc: "I've Taken part in Web DEv Competition By SMIT(Sylani Mass I.T Training ) And got First Position",
    },
  ];
  return (
    <div className="Background Experience">
      <h1 className="Grad_Heading"> Experiences</h1>
      <div className="mainCard">
        {Experiences.map((item, index) => (
          <div className="innerCard ExpInner">
            <h3 className="cardHeadings">{item.Tittle}</h3>
          <p className="cardDesc">  {item.Desc} </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
