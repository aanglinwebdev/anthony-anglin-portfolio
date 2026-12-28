import { useState } from "react";
import { Link } from "react-router-dom";
import "./ProjectCard.css";

function ProjectCard({ project }) {
  const [failedImage, setFailedImage] = useState(null);

  const showImage =
    project.image && failedImage !== project.image;

  return (
    <article className="project-card">
      <Link
        to={`/projects/${project.id}`}
        className="card-link"
      >
        {showImage && (
          <div className="card-image-container">
            <img
              src={project.image}
              alt={project.title}
              className="card-image"
              loading="lazy"
              onError={() => setFailedImage(project.image)}
            />
          </div>
        )}

        <div className="card-content">

          {project.category && (
            <p className="card-category">
              {project.category}
            </p>
          )}

          <h2 className="card-title">
            {project.title}
          </h2>

          {project.subtitle && (
            <p className="card-subtitle">
              {project.subtitle}
            </p>
          )}

          <p className="card-description">
            {project.description}
          </p>

          <ul className="card-tech-list">
            {project.tech?.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="card-tech-badge"
              >
                {tech}
              </li>
            ))}
          </ul>

          <span className="card-cta">
            View Case Study →
          </span>

        </div>
      </Link>
    </article>
  );
}

export default ProjectCard;