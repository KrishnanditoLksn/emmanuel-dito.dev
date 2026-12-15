import { useState } from "react";
import Link from "next/link";
import {
  Lang,
  PortfolioProject,
  ProjectCategory,
} from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";
import { SectionHeader } from "../atoms/SectionHeader";

interface ProjectsSectionProps {
  lang: Lang;
  projects: PortfolioProject[];
  categories: ProjectCategory[];
  copy: {
    sec2Kicker: string;
    sec2Title: string;
    sec2Hint: string;
    filterAll: string;
    specYear: string;
    specStack: string;
    specRole: string;
    btnOpenRepo: string;
    viewAllBtn?: string;
  };
  onViewAll?: () => void;
}

export function ProjectsSection({
  lang,
  projects,
  categories,
  copy,
  onViewAll,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<string>("all");

  const filtered = projects
    .map((p, idx) => ({ ...p, originalIdx: idx }))
    .filter((p) => filter === "all" || p.category === filter);

  const readCaseLabel =
    lang === "id" ? "BACA DETAIL PROYEK →" : "READ CASE STUDY →";

  return (
    <section id="sec-projects" className="ed-section">
      <SectionHeader
        kicker={copy.sec2Kicker}
        title={copy.sec2Title}
        hint={
          lang === "id"
            ? "KLIK UNTUK BACA HALAMAN DETAIL"
            : "CLICK TO OPEN CASE STUDY"
        }
        actionLabel={copy.viewAllBtn}
        onAction={onViewAll}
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
          {categories.map((cat) => (
            <EditorialButton
              key={cat.id}
              variant="pill"
              active={filter === cat.id}
              onClick={() => setFilter(cat.id)}
            >
              {lang === "id" ? cat.labelId : cat.labelEn}
            </EditorialButton>
          ))}
        </div>
        <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
          2024 — 2025
        </span>
      </div>

      {/* OPSI 03: Horizontal Case-Study Rows */}
      <div className="ed-case-list">
        {filtered.map((proj) => {
          const stackItems = proj.stack
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);

          return (
            <article key={proj.slug} className="ed-case-row">
              <Link
                href={`/projects/${proj.slug}`}
                className="ed-case-thumb"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
                  0{proj.originalIdx + 1} // {proj.category} • {proj.year}
                </span>
                <div className="ed-case-thumb-title">{proj.title}</div>
              </Link>

              <div>
                <div className="ed-case-head">
                  <Link
                    href={`/projects/${proj.slug}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <h3 className="ed-case-title">{proj.title}</h3>
                  </Link>
                  <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
                    {proj.role}
                  </span>
                </div>

                <p className="ed-case-desc">{proj.desc}</p>

                <div className="ed-case-footer">
                  <div className="ed-exp-tags" style={{ marginTop: 0 }}>
                    {stackItems.map((tech) => (
                      <span key={tech} className="ed-exp-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="ed-case-actions">
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="ed-btn-solid font-editorial-mono"
                    >
                      {readCaseLabel}
                    </Link>
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="ed-btn-ghost font-editorial-mono"
                    >
                      {copy.btnOpenRepo}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
