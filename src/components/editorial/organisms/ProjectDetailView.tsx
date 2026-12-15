"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "../editorial.css";
import { Lang } from "../../../domain/portfolio/entities";
import {
  editorialCopy,
  editorialProjects,
  portfolioMeta,
} from "../../../infrastructure/portfolio/portfolioRepository";
import projectList from "../../data/ProjectsData";
import { EditorialButton } from "../atoms/EditorialButton";

interface ProjectDetailViewProps {
  slug: string;
}

export function ProjectDetailView({ slug }: ProjectDetailViewProps) {
  const [lang, setLang] = useState<Lang>("id");
  const [nightMode, setNightMode] = useState(false);
  const [activeTocIdx, setActiveTocIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (nightMode) {
      document.body.classList.add("night");
    } else {
      document.body.classList.remove("night");
    }
    return () => document.body.classList.remove("night");
  }, [nightMode]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const t = editorialCopy[lang];
  const project =
    editorialProjects[lang].find((p) => p.slug === slug) ??
    editorialProjects[lang][0];
  const legacyProject = projectList().find((p) => p.slug === slug);

  const stackItems = project.stack
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const sections =
    project.sections && project.sections.length > 0
      ? project.sections
      : lang === "id"
      ? [
          {
            id: "proj-overview",
            heading: "01. Ringkasan & Latar Belakang",
            body: project.desc,
          },
          {
            id: "proj-architecture",
            heading: "02. Arsitektur & Cara Kerja",
            body: `Dalam pengerjaan ${project.title}, fokus utamanya adalah memastikan alur data tetap ringan, terstruktur, dan mudah dirawat.`,
          },
          {
            id: "proj-stack",
            heading: "03. Teknologi yang Dipakai",
            body: `Proyek ini dibangun menggunakan ${project.stack}.`,
          },
          {
            id: "proj-outcome",
            heading: "04. Hasil & Pembelajaran",
            body: `Berperan sebagai ${project.role} pada tahun ${project.year}.`,
          },
        ]
      : [
          {
            id: "proj-overview",
            heading: "01. Overview & Background",
            body: legacyProject?.longDescription || project.desc,
          },
          {
            id: "proj-architecture",
            heading: "02. Architecture & Approach",
            body: `While building ${project.title}, the main goal was keeping data flows lightweight, structured, and easy to maintain.`,
          },
          {
            id: "proj-stack",
            heading: "03. Tech Stack",
            body: `This project was engineered with ${project.stack}.`,
          },
          {
            id: "proj-outcome",
            heading: "04. Outcome & Takeaways",
            body: `Serving as ${project.role} in ${project.year}.`,
          },
        ];

  return (
    <div className="ed-page">
      {/* Masthead */}
      <header className="ed-masthead">
        <div className="ed-masthead-left font-editorial-mono">
          <span>{portfolioMeta.editionLabel}</span>
          <span>CASE STUDY // {project.year}</span>
        </div>
        <div className="ed-masthead-center">{portfolioMeta.brandName}</div>
        <div className="ed-masthead-right font-editorial-mono">
          <div className="ed-lang-switch" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`ed-lang-btn font-editorial-mono ${lang === "id" ? "active" : ""}`}
              onClick={() => setLang("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={`ed-lang-btn font-editorial-mono ${lang === "en" ? "active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
          <EditorialButton
            variant="ghost"
            active={nightMode}
            onClick={() => setNightMode((p) => !p)}
          >
            {t.btnInvert}
          </EditorialButton>
        </div>
      </header>

      {/* Sticky Back Bar + Reading Progress */}
      <nav className="ed-nav-bar" aria-label="Case study navigation">
        <Link href="/projects" className="ed-btn-ghost font-editorial-mono">
          {lang === "id" ? "← KEMBALI KE PROYEK" : "← BACK TO PROJECTS"}
        </Link>
        <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
          {project.kicker} • {project.category.toUpperCase()}
        </span>
        <div className="ed-reading-progress" aria-hidden="true">
          <div
            className="ed-reading-progress-bar"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </nav>

      {/* 2-Column Case Study Reader + Sticky Right Daftar Isi */}
      <div className="ed-article-reader" style={{ borderTop: "none" }}>
        <article className="ed-article-body">
          <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
            {project.kicker} — {project.role}
          </span>
          <h1 className="ed-article-title" style={{ marginTop: "8px" }}>
            {project.title}
          </h1>
          <p className="ed-pull-quote">{project.subtitle}</p>

          <div className="ed-article-prose">
            {sections.map((sec) => (
              <div key={sec.id}>
                <h4 id={sec.id}>{sec.heading}</h4>
                <p>{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="ed-exp-tags" style={{ marginTop: "18px" }}>
            {stackItems.map((tech) => (
              <span key={tech} className="ed-exp-tag">
                {tech}
              </span>
            ))}
          </div>

          <div style={{ marginTop: "28px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="ed-btn-solid font-editorial-mono"
            >
              {t.btnOpenRepo}
            </a>
            <Link href="/projects" className="ed-btn-ghost font-editorial-mono">
              {lang === "id" ? "LIHAT PROYEK LAINNYA" : "VIEW OTHER PROJECTS"}
            </Link>
          </div>
        </article>

        <aside className="ed-article-toc">
          <div className="ed-toc-sticky">
            <span className="font-editorial-mono ed-toc-title">{t.tocHeading}</span>
            <ul className="ed-toc-list">
              {sections.map((sec, i) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    className={`ed-toc-item ${activeTocIdx === i ? "active" : ""}`}
                    onClick={() => {
                      setActiveTocIdx(i);
                      document
                        .getElementById(sec.id)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    <span className="font-editorial-mono ed-toc-num">0{i + 1}</span>
                    <span>{sec.heading.replace(/^\d+\.\s*/, "")}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="ed-insp-specs" style={{ marginTop: "24px" }}>
              <div>
                <span className="font-editorial-mono">{t.specYear}</span>
                <strong>{project.year}</strong>
              </div>
              <div>
                <span className="font-editorial-mono">{t.specRole}</span>
                <strong style={{ textAlign: "right" }}>{project.role}</strong>
              </div>
              <div>
                <span className="font-editorial-mono">CATEGORY</span>
                <strong>{project.category.toUpperCase()}</strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
