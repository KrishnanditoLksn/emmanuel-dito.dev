import { useState } from "react";
import { PortfolioProject } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";
import { SectionHeader } from "../atoms/SectionHeader";

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  copy: {
    sec2Kicker: string;
    sec2Title: string;
    sec2Hint: string;
    filterAll: string;
    filterKotlin: string;
    filterPython: string;
    specYear: string;
    specStack: string;
    specRole: string;
    btnOpenRepo: string;
  };
}

export function ProjectsSection({ projects, copy }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<"all" | "kotlin" | "python">("all");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const filtered = projects
    .map((p, idx) => ({ ...p, originalIdx: idx }))
    .filter((p) => filter === "all" || p.category === filter);

  const current = projects[selectedIdx] ?? projects[0];

  return (
    <section id="sec-projects" className="ed-section">
      <SectionHeader
        kicker={copy.sec2Kicker}
        title={copy.sec2Title}
        hint={copy.sec2Hint}
      />

      <div className="ed-filter-bar">
        <div className="ed-filter-pills font-editorial-mono">
          <EditorialButton
            variant="pill"
            active={filter === "all"}
            onClick={() => setFilter("all")}
          >
            {copy.filterAll}
          </EditorialButton>
          <EditorialButton
            variant="pill"
            active={filter === "kotlin"}
            onClick={() => setFilter("kotlin")}
          >
            {copy.filterKotlin}
          </EditorialButton>
          <EditorialButton
            variant="pill"
            active={filter === "python"}
            onClick={() => setFilter("python")}
          >
            {copy.filterPython}
          </EditorialButton>
        </div>
        <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
          2024 — 2025
        </span>
      </div>

      <div className="ed-projects-layout">
        <div className="ed-project-list">
          {filtered.map((proj) => (
            <button
              key={proj.slug}
              type="button"
              className={`ed-project-row ${
                selectedIdx === proj.originalIdx ? "selected" : ""
              }`}
              onClick={() => setSelectedIdx(proj.originalIdx)}
            >
              <span className="font-editorial-mono ed-p-idx">
                0{proj.originalIdx + 1}
              </span>
              <div>
                <div className="ed-p-title">{proj.title}</div>
                <div className="ed-p-sub">{proj.subtitle}</div>
              </div>
              <span className="font-editorial-mono">{proj.category}</span>
            </button>
          ))}
        </div>

        <aside className="ed-project-inspector">
          <div>
            <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
              {current.kicker}
            </span>
            <h3 className="ed-insp-title">{current.title}</h3>
            <p className="ed-insp-body">{current.desc}</p>
            <div className="ed-insp-specs">
              <div>
                <span className="font-editorial-mono">{copy.specYear}</span>
                <strong>{current.year}</strong>
              </div>
              <div>
                <span className="font-editorial-mono">{copy.specStack}</span>
                <strong style={{ textAlign: "right" }}>{current.stack}</strong>
              </div>
              <div>
                <span className="font-editorial-mono">{copy.specRole}</span>
                <strong style={{ textAlign: "right" }}>{current.role}</strong>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a
              href={current.link}
              target="_blank"
              rel="noreferrer"
              className="ed-btn-solid font-editorial-mono"
            >
              {copy.btnOpenRepo}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
