"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioCopy } from "./copy";
import { Icon } from "./icons";

const projects = [
  {
    id: "language",
    name: "Belajar Bahasa",
    category: "Web",
    stack: ["Next.js", "TypeScript", "Supabase"],
    repository: "https://github.com/Ferdiannnn/jsbelajarbahasa",
  },
  {
    id: "finance",
    name: "Catat Keuangan",
    category: "Mobile",
    stack: ["Flutter", "Dart", "SQLite"],
    repository: "https://github.com/Ferdiannnn/catatkeuangan",
  },
  {
    id: "commerce",
    name: "E-commerce API",
    category: "API",
    stack: ["Laravel", "PHP", "REST API"],
    repository: "https://github.com/Ferdiannnn/EcommerceAPILaravel",
  },
  {
    id: "nusantara",
    name: "Nusantara API",
    category: "API",
    stack: ["Express.js", "Prisma", "PostgreSQL"],
    repository: "https://github.com/Ferdiannnn/nusantara",
  },
] as const;

const categories = ["all", "Web", "Mobile", "API"] as const;
const categoryIcons = { Web: "screen", Mobile: "phone", API: "code" } as const;

type Project = (typeof projects)[number];
type ProjectCopy = PortfolioCopy["projects"];

export function ProjectGallery({ text }: { text: ProjectCopy }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visibleProjects = projects.filter((project) => category === "all" || category === project.category);
  const detail = selected && text.items[selected.id];

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return (
    <section id="proyek" className="shell section-block projects" aria-labelledby="projects-title">
      <div className="projects-heading">
        <div className="section-heading">
          <h2 id="projects-title">{text.title}</h2>
          <p>{text.description}</p>
          <a className="button button-secondary github-link" href="https://github.com/Ferdiannnn">
            {text.githubLink} <Icon name="up-right" size={16} />
          </a>
        </div>
        <div className="filters" role="group" aria-label={text.filterLabel}>
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>
              {item === "all" ? text.all : item}
            </button>
          ))}
        </div>
      </div>
      <p className="visually-hidden" role="status">
        {visibleProjects.length} {visibleProjects.length === 1 ? text.shownOne : text.shownMany}
      </p>
      <div className="project-grid">
        {visibleProjects.map((project) => {
          const projectText = text.items[project.id];

          return (
            <article className="project-card" key={project.id} aria-labelledby={`project-${project.id}`}>
              <h3 className="project-title" id={`project-${project.id}`}>
                <Icon name={categoryIcons[project.category]} />
                {project.name}
              </h3>
              <p className="project-type">{projectText.type}</p>
              <p className="project-description">{projectText.description}</p>
              <ul className="tags" aria-label={text.technologies}>
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <div className="project-actions">
                <a className="button button-outline" href={project.repository} aria-label={`${text.repository} · ${project.name}`}>
                  {text.repository} <Icon name="up-right" size={16} />
                </a>
                <button
                  className="button button-secondary"
                  type="button"
                  aria-label={`${text.details} · ${project.name}`}
                  aria-haspopup="dialog"
                  onClick={() => setSelected(project)}
                >
                  {text.details}
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby="project-detail-title"
        onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        <div className="dialog-content">
          <form method="dialog"><button className="dialog-close" aria-label={text.close}><Icon name="close" /></button></form>
          {selected && detail && (
            <>
              <h2 id="project-detail-title">{selected.name}</h2>
              <p>{detail.description}</p>
              <h3>{text.approach}</h3>
              <p>{detail.approach}</p>
              <h3>{text.features}</h3>
              <ul className="feature-list">{detail.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <ul className="tags" aria-label={text.technologies}>
                {selected.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <div className="project-actions">
                <a className="button button-outline" href={selected.repository}>
                  {text.repository} <Icon name="up-right" size={16} />
                </a>
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
