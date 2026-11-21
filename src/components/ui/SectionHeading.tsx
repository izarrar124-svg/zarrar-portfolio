import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="font-display text-[1.85rem] font-bold tracking-[-0.035em] text-balance text-foreground sm:text-[2.25rem] md:text-[2.65rem] md:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="prose-muted mt-4 max-w-2xl text-[0.98rem] sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
