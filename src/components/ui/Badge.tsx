import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "soft";

const variants: Record<BadgeVariant, string> = {
  default: "border-border/90 bg-[#1c2536] text-foreground-muted",
  accent: "border-accent/35 bg-[#0c1524]/92 text-accent backdrop-blur-md shadow-[0_0_0_1px_rgba(77,150,255,0.08)]",
  soft: "border-accent/30 bg-accent-soft text-accent",
};

export function Badge({
  children,
  className,
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-1 text-[0.7rem] font-medium tracking-wide",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
