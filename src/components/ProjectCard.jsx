import { Link } from "react-router-dom";
import "./ProjectCard.css";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link to={`/projects/${project.id}`} className="card-link">
        <div className="card-image-container">
          <img
            src={project.image}
            alt={project.title}
            className="card-image"
          />
        </div>

        <div className="card-content">
          <h3 className="card-title">{project.title}</h3>

          {project.subtitle && (
            <p className="card-subtitle">{project.subtitle}</p>
          )}

          <p className="card-description">{project.description}</p>

          <div className="card-tech-list">
            {project.tech.slice(0, 3).map((tech) => (
              <span key={tech} className="card-tech-badge">
                {tech}
              </span>
            ))}
          </div>

          <span className="card-cta">View Case Study →</span>
        </div>
      </Link>
    </article>
  );
}

export default ProjectCard;