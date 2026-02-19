import { useEffect, useState } from "react";
import { getProjects } from "../utils/storage";
import "../styles/projects.css";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  return (
    <div className="projects-page">
      <h1>Saved Projects</h1>

      {projects.length === 0 && (
        <div className="empty-state">No saved searches yet.</div>
      )}

      {projects.map((project) => (
        <div key={project.id} className="project-card">
          <p><strong>Query:</strong> {project.query}</p>
          <p><strong>Created:</strong> {project.createdAt}</p>
        </div>
      ))}
    </div>
  );
};

export default Projects;
