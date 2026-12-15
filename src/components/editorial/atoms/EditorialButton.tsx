import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "solid" | "ghost" | "pill" | "tab";

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  active?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  solid: "ed-btn-solid font-editorial-mono",
  ghost: "ed-btn-ghost font-editorial-mono",
  pill: "ed-filter-pill font-editorial-mono",
  tab: "ed-nav-tab font-editorial-mono",
};

export function EditorialButton({
  variant = "ghost",
  active = false,
  className = "",
  type = "button",
  ...props
}: EditorialButtonProps) {
  return (
    <button
      type={type}
      className={`${variantClasses[variant]} ${active ? "active" : ""} ${className}`.trim()}
      {...props}
    />
  );
}
