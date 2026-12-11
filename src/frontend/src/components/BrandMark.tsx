import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "inverse";
}) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "devnagari-display text-2xl font-bold tracking-tight md:text-[1.7rem]",
          tone === "inverse" ? "text-primary-foreground" : "text-foreground",
        )}
      >
        अन्नपात्रम्
      </span>
      <span
        className={cn(
          "mt-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.32em]",
          tone === "inverse"
            ? "text-primary-foreground/70"
            : "text-muted-foreground",
        )}
      >
        Annapatram Foods
      </span>
      <span
        className={cn(
          "mt-1 text-[0.6rem] italic tracking-wide",
          tone === "inverse"
            ? "text-primary-foreground/60"
            : "text-muted-foreground/80",
        )}
      >
        Not just another tiffin
      </span>
    </span>
  );
}
