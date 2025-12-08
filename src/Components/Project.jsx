import { useEffect, useState } from "react";
import "./Project.css";
function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/data/Projects.json")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <div className="Background ProjectsMain">
      <h1 className="Grad_Heading">My Projects</h1>
      <div className="flexCont">
        {projects.map((project) => (
          <div
            className="mainProjects"
            key={project.id}
          >
            <h2 className="projectsName">{project.name}</h2>{" "}
            <img
              className="projectsImg"
              src={project.image}
              alt={project.name}
            />
              <p className="linkingPara">
                <a
                  className="Link link1"
                  href={project.liveLink}
                  target="_blank"
                >
                  Live Demo
                </a>{" "}
                |
                <a
                  className="Link link2"
                  href={project.githubLink}
                  target="_blank"
                >
                  {" "}
                  GitHub
                </a>
              </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
