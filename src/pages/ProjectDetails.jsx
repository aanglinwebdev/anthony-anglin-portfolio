import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projectsData";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);
  const [failedImage, setFailedImage] = useState(null);

  if (!project) {
    return (
      <main className="case-study-page">
        <div className="case-study-container">
          <h1>Project not found</h1>

          <Link to="/projects" className="case-back">
            ← Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  const sections = [
    {
      title: "Key Responsibilities & Features",
      items: project.features,
    },
    {
      title: "Challenges & Solutions",
      items: project.challenges,
    },
    {
      title: "Key Learnings",
      items: project.learnings,
    },
    {
      title: "Next Steps",
      items: project.nextSteps,
    },
  ];

  const hasLiveDemo =
    project.live && project.live !== "#";

  const hasExternalLinks =
    hasLiveDemo || project.github;

  const showImage =
    project.image && failedImage !== project.image;

  return (
    <main className="case-study-page">
      <div className="case-study-container">

        <Link to="/projects" className="case-back">
          ← Back to Projects
        </Link>

        <header className="case-header">

          {project.category && (
            <p className="case-category">
              {project.category}
            </p>
          )}

          <h1>{project.title}</h1>

          {project.subtitle && (
            <p className="case-subtitle">
              {project.subtitle}
            </p>
          )}
        </header>

        {showImage && (
          <img
            src={project.image}
            alt={project.title}
            className="case-image"
            onError={() => setFailedImage(project.image)}
          />
        )}

        <div className="case-layout">

          <div className="case-content">

            {project.overview && (
              <section className="case-section">
                <h2>Overview</h2>
                <p>{project.overview}</p>
              </section>
            )}

            {project.problem && (
              <section className="case-section">
                <h2>The Challenge</h2>
                <p>{project.problem}</p>
              </section>
            )}

            {project.goal && (
              <section className="case-section">
                <h2>Objective</h2>
                <p>{project.goal}</p>
              </section>
            )}

            {sections
              .filter(({ items }) => items?.length > 0)
              .map(({ title, items }) => (
                <section
                  key={title}
                  className="case-section"
                >
                  <h2>{title}</h2>

                  <ul className="case-list">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}

          </div>

          <aside className="case-sidebar">

            <section className="case-side-card">
              <h2>Tools &amp; Skills</h2>

              <ul className="case-tech-list">
                {project.tech?.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </section>

            {hasExternalLinks && (
              <section className="case-side-card">
                <h2>Project Links</h2>

                <div className="case-links">

                  {hasLiveDemo && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-primary"
                    >
                      Live Website ↗
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-secondary"
                    >
                      GitHub Repository ↗
                    </a>
                  )}

                </div>
              </section>
            )}

          </aside>
        </div>

        <footer className="case-footer">
          <Link to="/projects" className="case-back">
            ← Explore More Projects
          </Link>
        </footer>

      </div>
    </main>
  );
}

export default ProjectDetails;