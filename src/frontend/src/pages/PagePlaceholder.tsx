import { ROUTES, type RouteDef } from "@/lib/routes";
import { ArrowRight } from "lucide-react";

/**
 * Temporary shell for a page whose body is delivered by its own page task.
 * Renders the page heading and a link back home so every route is reachable
 * and deep-linkable before the page body lands.
 */
export function PagePlaceholder({ route }: { route: RouteDef }) {
  const others = ROUTES.filter(
    (r) => r.key !== route.key && r.key !== "owner" && r.key !== "home",
  ).slice(0, 4);

  return (
    <div
      data-ocid={`${route.key}.page`}
      className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28"
    >
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
        Annapatram
      </span>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
        {route.label}
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
        This page is being prepared. In the meantime, explore the rest of the
        Annapatram kitchen.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#/"
          data-ocid={`${route.key}.home_link`}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Back to home
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
        {others.map((r) => (
          <a
            key={r.key}
            href={r.href}
            className="inline-flex items-center rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-smooth hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {r.label}
          </a>
        ))}
      </div>
    </div>
  );
}
