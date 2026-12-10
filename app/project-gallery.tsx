"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioCopy } from "./copy";
import { Icon } from "./icons";

const projects = [
  {
    id: "stock",
    name: "StockPilot",
    category: "Web",
    stack: ["Laravel", "Next.js"],
  },
  {
    id: "route",
    name: "RuteKirim",
    category: "Mobile",
    stack: ["Flutter", "REST API"],
  },
  {
    id: "bridge",
    name: "OrderBridge",
    category: "API",
    stack: ["Express.js", "REST API"],
  },
] as const;

const categories = ["all", "Web", "Mobile", "API"] as const;

type Project = (typeof projects)[number];
type ProjectCopy = PortfolioCopy["projects"];

function ProjectArtwork({ project, text }: { project: Project; text: ProjectCopy }) {
  if (project.id === "stock") {
    const preview = text.stockPreview;
    return (
      <div className="project-art stock-art" aria-hidden="true">
        <div className="mini-dashboard">
          <div className="mini-browser"><i /><i /><i /><span>StockPilot</span></div>
          <div className="dashboard-body">
            <div className="dashboard-sidebar">
              <b>◈ StockPilot</b>
              {preview.navigation.map((label) => <span key={label}>{label}</span>)}
            </div>
            <div className="dashboard-main">
              <b>{preview.title}</b>
              <table className="mini-inventory">
                <thead><tr>{preview.columns.map((label) => <th key={label}>{label}</th>)}</tr></thead>
                <tbody>
                  {preview.rows.map(([item, location, status]) => (
                    <tr key={item}><td>{item}</td><td>{location}</td><td>{status}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "route") {
    const preview = text.routePreview;
    return (
      <div className="project-art route-art" aria-hidden="true">
        <div className="mini-phone phone-rear">
          <div className="phone-top">{preview.map}</div>
          <div className="mini-map"><i /><i /><i /></div>
        </div>
        <div className="mini-phone phone-front">
          <div className="phone-top">RuteKirim</div>
          <div className="phone-content">
            <small>{preview.today}</small>
            <b>{preview.deliveries}</b>
            <div className="phone-summary">{preview.stops} <span>↗</span></div>
            <div className="phone-item"><i /> Jl. Melati 12 <small>{preview.inTransit}</small></div>
            <div className="phone-item"><i /> Jl. Kenanga 8 <small>{preview.pending}</small></div>
            <div className="phone-item"><i /> Jl. Anggrek 24 <small>{preview.pending}</small></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-art bridge-art" aria-hidden="true">
      <div className="mini-terminal">
        <div className="mini-browser"><i /><i /><i /><span>OrderBridge API</span></div>
        <div className="terminal-body">
          <span className="terminal-request"><b>POST</b> /v1/orders</span>
          <span className="terminal-status">201 Created</span>
          <div className="terminal-code">
            {"{"}<br />
            &nbsp; <i>&quot;id&quot;</i>: <strong>&quot;ord_8f24&quot;</strong>,<br />
            &nbsp; <i>&quot;status&quot;</i>: <strong>&quot;received&quot;</strong>,<br />
            &nbsp; <i>&quot;source&quot;</i>: <strong>&quot;storefront&quot;</strong><br />
            {"}"}
          </div>
        </div>
      </div>
    </div>
  );
}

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
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <ProjectArtwork project={project} text={text} />
            <div className="project-body">
              <p className="project-type">{project.category} / {text.items[project.id].type}</p>
              <h3>
                <button className="project-button" type="button" onClick={() => setSelected(project)} aria-haspopup="dialog">
                  {project.name}<span className="project-arrow"><Icon name="up-right" size={19} /></span>
                </button>
              </h3>
              <p className="project-description">{text.items[project.id].description}</p>
              <ul className="tags" aria-label={text.technologies}>
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          </article>
        ))}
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
              <p className="eyebrow">{text.concept} · {selected.category}</p>
              <h2 id="project-detail-title">{selected.name}</h2>
              <p>{detail.description}</p>
              <h3>{text.problem}</h3>
              <p>{detail.problem}</p>
              <h3>{text.approach}</h3>
              <p>{detail.approach}</p>
              <h3>{text.features}</h3>
              <ul className="feature-list">{detail.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <ul className="tags" aria-label={text.technologies}>
                {selected.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
