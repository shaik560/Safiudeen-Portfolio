import { useState } from "react";
import { PROJECTS } from "../data/portfolio";
import { CATEGORIES } from "../data/caseStudyDepth";
import ArrowIcon from "./ArrowIcon";
import CaseStudyModal from "./CaseStudyModal";
import ProjectArt from "./ProjectArt";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project, index, onOpen }) {
  const { id, title, role, summary, tags, accent } = project;

  return (
    <Reveal className="project-wrap" delay={(index % 3) * 80}>
      <button
        className="project-card"
        type="button"
        onClick={() => onOpen(project)}
        style={{ "--accent": accent }}
      >
        <span className="project-card__thumb" aria-hidden="true">
          <span className="project-card__number">0{index + 1}</span>
          <ProjectArt id={id} title={title} />
        </span>

        <span className="project-card__body">
          <span className="project-card__role">{project.type || role}</span>
          <strong>{title}</strong>
          <span className="project-card__summary">{summary}</span>
          <span className="chip-list">
            {tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </span>
          <span className="project-card__cta">
            <span className="arrow-button__icon" aria-hidden="true">
              <ArrowIcon />
            </span>
            View case study
          </span>
        </span>
      </button>
    </Reveal>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [category, setCategory] = useState("all");
  const visible = category === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section className="section projects" id="projects">
      <SectionHeading
        badge="Project"
        title="Selected Projects"
        text="Agency, freelance, and self-driven work. Open any card for the full case study."
      />

      <div className="filters" role="tablist" aria-label="Filter projects">
        {CATEGORIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={category === id}
            className={`filters__btn ${category === id ? "is-active" : ""}`}
            onClick={() => setCategory(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="projects__grid">
        {visible.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onOpen={setActiveProject} />
        ))}
      </div>

      {activeProject && (
        <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}
