interface SectionHeaderProps {
  kicker: string;
  title: string;
  hint: string;
  animatedRule?: boolean;
}

export function SectionHeader({
  kicker,
  title,
  hint,
  animatedRule = false,
}: SectionHeaderProps) {
  return (
    <div className={`ed-sec-header ${animatedRule ? "ed-press-rule" : ""}`}>
      <div>
        <span className="font-editorial-mono ed-sec-kicker">{kicker}</span>
        <h2 className="font-editorial-serif">{title}</h2>
      </div>
      <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
        {hint}
      </span>
    </div>
  );
}
