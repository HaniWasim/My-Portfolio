import React from "react";
import "./CoCurricular.css";
import {
  FaUserTie,
  FaFistRaised,
  FaHockeyPuck,
  FaMedal,
  FaHandsHelping,
} from "react-icons/fa";

function CoCurricular() {
  const activities = [
    {
      icon: <FaUserTie  size={40} color="rgba(104, 4, 4, 0.91)"/>,
      title: "Head Boy – School Leadership",
      desc: "Led student body, organized events, managed discipline and represented the school in official activities.",
    },
    {
      icon: <FaFistRaised size={40} color="rgba(104, 4, 4, 0.91)"/>,
      title: "MMA Participant",
      desc: "Participated in multiple MMA fights showing discipline, focus and competitive spirit.",
    },
    {
      icon: <FaHockeyPuck size={40} color="rgba(104, 4, 4, 0.91)"/>,
      title: "Hockey Player",
      desc: "Played in inter-school hockey matches demonstrating teamwork and athletic performance.",
    },
    {
      icon: <FaMedal size={40} color="rgba(104, 4, 4, 0.91)"/>,
      title: "1st Position – Spelling Bee",
      desc: "Achieved first place in spelling bee competition reflecting strong vocabulary and quick thinking.",
    },
    {
      icon: <FaHandsHelping size={40} color="rgba(104, 4, 4, 0.91)"/>,
      title: "Event Volunteer",
      desc: "Actively volunteered in various school and university events, assisting in management and coordination.",
    },
  ];

  return (
    <div className="co-container ">
      <h1 className="co-heading Grad_Heading">Co-Curricular Activities</h1>
      <div className="co-main mainCard">
        {activities.map((item, index) => (
          <div className="co-card innerCard" key={index}>
            <div className="co-icon icon">{item.icon}</div>
            <h3 className="co-title cardHeadings">{item.title}</h3>
            <p className="co-desc cardDesc">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoCurricular;
