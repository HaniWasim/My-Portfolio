import React from "react";
import "./Skills.css";
function Skills() {
  return (
    <div className="Backgrond_Skills">
      <h1 className="Grad_Heading">Skills</h1>
      <div className="mainCard">
        <div className="innerCard  SkillsColor">
          <h3 className="cardHeadings">Communication Skills</h3>
          <p className="cardDesc">clearly expressing ideas and listening actively</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">Teamwork & Collaboration</h3>
          <p className="cardDesc">working well with groups and contributing effectively</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">Problem-Solving</h3>
          <p className="cardDesc">analyzing issues and finding practical solutions</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">Time Management</h3>
          <p className="cardDesc">managing tasks and meeting deadlines</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">Leadership Qualities</h3>
          <p className="cardDesc">taking initiative and guiding others when needed</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">HTML</h3>
          <p className="cardDesc">Structure semantic, accessible web pages with clean markup.</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">CSS</h3>
          <p className="cardDesc">
            Style responsive, mobile-first layouts using modern techniques
            (Flexbox, Grid). 
          </p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">JavaScript</h3> 
          <p className="cardDesc">Build interactive client-side features and logic</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3 className="cardHeadings">React</h3>
          <p className="cardDesc">
            Create reusable, state-driven UI components with hooks and
            component-based architecture. 
          </p>
        </div>
      </div>
    </div> 
  );
}

export default Skills;
