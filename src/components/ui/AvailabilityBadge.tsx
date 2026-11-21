import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function AvailabilityBadge({
  className = "inline-flex",
}: {
  className?: string;
}) {
  if (!siteConfig.availability.available) return null;

  return (
    <span
      className={cn(
        "items-center gap-2 rounded-lg border border-success/25 bg-[#0f1f1a] px-2.5 py-1 text-[0.68rem] font-medium tracking-wide text-success",
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-45 motion-reduce:animate-none" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
      </span>
      {siteConfig.availability.label}
    </span>
  );
}
