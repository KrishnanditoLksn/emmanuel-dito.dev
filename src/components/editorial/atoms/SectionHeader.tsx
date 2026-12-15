import { EditorialButton } from "./EditorialButton";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  hint: string;
  animatedRule?: boolean;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({
  kicker,
  title,
  hint,
  animatedRule = false,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  return (
    <div className={`ed-sec-header ${animatedRule ? "ed-press-rule" : ""}`}>
      <div>
        <span className="font-editorial-mono ed-sec-kicker">{kicker}</span>
        <h2 className="font-editorial-serif">{title}</h2>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
        <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
          {hint}
        </span>
        {actionLabel && onAction && (
          <EditorialButton variant="ghost" onClick={onAction}>
            {actionLabel}
          </EditorialButton>
        )}
      </div>
    </div>
  );
}
