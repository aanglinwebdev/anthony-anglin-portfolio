import { projects } from "../data/projectsData";
import ProjectCard from "../components/ProjectCard";
import "../components/ProjectCard.css";

function ProjectsPage() {
  const featuredProjects = projects.filter(
    (project) => project.featured !== false
  );

  return (
    <main className="projects-page">
      <div className="projects-container">
        <header className="projects-intro">
          <h1>Projects &amp; Case Studies</h1>

          <p>
            A selection of professional IT experience,
            application development and technical
            projects demonstrating practical
            problem-solving and technical capabilities.
          </p>
        </header>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default ProjectsPage;