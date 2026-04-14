import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projectsData";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <section className="project-details not-found">
        <div className="project-details-container">
          <h2>Project not found</h2>
          <Link to="/projects" className="btn secondary back-btn">
            ← Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="project-details">
      <div className="project-details-container">
        <Link to="/projects" className="btn secondary back-btn">
          ← Back to Projects
        </Link>

        <header className="project-header">
          <h1 className="project-title">{project.title}</h1>
          {project.subtitle && (
            <p className="project-subtitle">{project.subtitle}</p>
          )}
        </header>

        <img
          src={project.image}
          alt={project.title}
          className="project-image"
        />

        <div className="project-links">
          {project.live && project.live !== "#" && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              Live Demo
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              GitHub
            </a>
          )}
        </div>

        <div className="project-section">
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </div>

        <div className="project-section">
          <h2>Problem</h2>
          <p>{project.problem}</p>
        </div>

        <div className="project-section">
          <h2>Goal</h2>
          <p>{project.goal}</p>
        </div>

        <div className="project-section">
          <h2>Tech Stack</h2>
          <div className="tech-stack">
            {project.tech.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="project-section">
          <h2>Key Features</h2>
          <ul className="project-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="project-section">
          <h2>Challenges & Fixes</h2>
          <ul className="project-list">
            {project.challenges.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>
        </div>

        <div className="project-section">
          <h2>What I Learned</h2>
          <ul className="project-list">
            {project.learnings.map((learning) => (
              <li key={learning}>{learning}</li>
            ))}
          </ul>
        </div>

        <div className="project-section">
          <h2>Next Improvements</h2>
          <ul className="project-list">
            {project.nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;