
import {
  School,
  BriefcaseBusiness,
  Utensils,
} from "lucide-react";

function Projects() {
  const projects = [
    {
      icon: School,
      title: "School Management System",
      description:
        "A web-based school management system for managing students, attendance, fees, results and assignments.",
      technology: "React • Node.js • MySQL",
      link: "https://school-lms-peach.vercel.app/",
    },

    {
      icon: BriefcaseBusiness,
      title: "Portfolio Website",
      description:
        "A modern responsive personal portfolio website built using React.",
      technology: "React • JavaScript • CSS",
    },

    {
      icon: Utensils,
      title: "Royal Refreshment Center",
      description:
        "A restaurant management and POS billing system for managing food, orders, invoices, expenses and sales reports.",
      technology: "React • JavaScript • CSS",
      link: "https://frontend-eta-fawn-45.vercel.app",
    },
  ];

  return (
    <section className="section" id="projects">
      <div className="section-title">
        <p>MY RECENT WORK</p>
        <h2>
          My <span>Projects</span>
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <div className="project-card" key={index}>
              <div className="project-icon">
                <Icon size={38} strokeWidth={1.8} />
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="technology">
                {project.technology}
              </div>

              <button
                className="project-btn"
                disabled={!project.link}
                onClick={() => {
                  if (project.link) {
                    window.open(
                      project.link,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
              >
                View Project →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
