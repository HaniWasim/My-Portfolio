import React from "react";
import "./CoCurricular.css";
// import { FaUserTie, FaFistRaised, FaHockeyPuck, FaMedal, FaHandsHelping } from "react-icons/fa";
<script src="https://kit.fontawesome.com/bcb85da006.js" crossorigin="anonymous"></script>
function CoCurricular() {
  const activities = [
    {
        icon: <i class="fa-solid fa-user-tie" ></i>,
        title: "Head Boy – School Leadership",
      desc: "Led student body, organized events, managed discipline and represented the school in official activities."
    },
    {
    //   icon: <FaFistRaised />,
      title: "MMA Participant",
      desc: "Participated in multiple MMA fights showing discipline, focus and competitive spirit."
    },
    {
    //   icon: <FaHockeyPuck />,
      title: "Hockey Player",
      desc: "Played in inter-school hockey matches demonstrating teamwork and athletic performance."
    },
    {
    //   icon: <FaMedal />,
      title: "1st Position – Spelling Bee",
      desc: "Achieved first place in spelling bee competition reflecting strong vocabulary and quick thinking."
    },
    {
    //   icon: <FaHandsHelping />,
      title: "Event Volunteer",
      desc: "Actively volunteered in various school and university events, assisting in management and coordination."
    }
  ];

  return (
    <div className="co-container">
      <h1 className="co-heading">Co-Curricular Activities</h1>
      <div className="co-grid">
        {activities.map((item, index) => (
          <div className="co-card" key={index}>
            <div className="co-icon">{item.icon}</div>
            <h3 className="co-title">{item.title}</h3>
            <p className="co-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoCurricular;
