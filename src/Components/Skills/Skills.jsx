import React from "react";
import "./Skills.css";
function Skills() {
  return (
    <div className="Backgrond_Skills">
      <h1 className="Grad_Heading">Skills</h1>
      <div className="mainCard">
        <div className="innerCard  SkillsColor">
          <h3>Communication Skills</h3>
          <p>clearly expressing ideas and listening actively</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>Teamwork & Collaboration</h3>
          <p>working well with groups and contributing effectively</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>Problem-Solving</h3>
          <p>analyzing issues and finding practical solutions</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>Time Management</h3>
          <p>managing tasks and meeting deadlines</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>Leadership Qualities</h3>
          <p>taking initiative and guiding others when needed</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>HTML</h3>
          <p>Structure semantic, accessible web pages with clean markup.</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>CSS</h3>
          <p>
            Style responsive, mobile-first layouts using modern techniques
            (Flexbox, Grid). 
          </p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>JavaScript</h3> 
          <p>Build interactive client-side features and logic</p>
        </div>
        <div className="innerCard SkillsColor">
          <h3>React</h3>
          <p>
            Create reusable, state-driven UI components with hooks and
            component-based architecture. 
          </p>
        </div>
      </div>
    </div> 
  );
}

export default Skills;
