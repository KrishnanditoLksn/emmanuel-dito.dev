import { SectionHeader } from "../atoms/SectionHeader";

interface SkillsSectionProps {
  copy: {
    sec4Kicker: string;
    sec4Title: string;
    sec4Hint: string;
    cap0Title: string;
    cap0Body: string;
    cap1Title: string;
    cap1Body: string;
    cap2Title: string;
    cap2Body: string;
    viewAllBtn?: string;
  };
  onViewAll?: () => void;
}

export function SkillsSection({ copy, onViewAll }: SkillsSectionProps) {
  const columns = [
    {
      kicker: "01 // CORE",
      title: copy.cap0Title,
      body: copy.cap0Body,
      tags: "KOTLIN • GOLANG • PYTHON • TS • PHP",
    },
    {
      kicker: "02 // PRODUCT",
      title: copy.cap1Title,
      body: copy.cap1Body,
      tags: "ANDROID MVVM • NEXT.JS • LARAVEL • GRAPHQL",
    },
    {
      kicker: "03 // INFRA",
      title: copy.cap2Title,
      body: copy.cap2Body,
      tags: "LINUX • DOCKER • NETWORKING • FIREBASE",
    },
  ];

  return (
    <section id="sec-skills" className="ed-section">
      <SectionHeader
        kicker={copy.sec4Kicker}
        title={copy.sec4Title}
        hint={copy.sec4Hint}
        actionLabel={copy.viewAllBtn}
        onAction={onViewAll}
      />

      <div className="ed-cap-grid">
        {columns.map((col) => (
          <div key={col.kicker} className="ed-cap-col">
            <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
              {col.kicker}
            </span>
            <h3>{col.title}</h3>
            <p className="ed-cap-prose">{col.body}</p>
            <div className="ed-cap-tags">{col.tags}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
