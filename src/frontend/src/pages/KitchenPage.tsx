import { KitchenSection } from "@/components/KitchenSection";
import { ROUTES } from "@/lib/routes";
import { ArrowRight, ChefHat } from "lucide-react";

const contactHref =
  ROUTES.find((r) => r.key === "contact")?.href ?? "#/contact";

export function KitchenPage() {
  return (
    <div data-ocid="kitchen.page">
      <section
        aria-labelledby="kitchen-page-heading"
        className="relative overflow-hidden bg-gradient-subtle"
      >
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:px-8 md:pb-20 md:pt-28">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
            <ChefHat className="size-3.5" aria-hidden="true" />
            Our kitchen
          </span>
          <h1
            id="kitchen-page-heading"
            className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl"
          >
            A Kitchen You Can Trust.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Warm food begins with a clean, careful kitchen. Here is the standard
            behind every Annapatram tiffin — and how we plan to open it up to
            you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={contactHref}
              data-ocid="kitchen.start_tiffin_button"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Start your tiffin
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={
                ROUTES.find((r) => r.key === "promises")?.href ?? "#/promises"
              }
              data-ocid="kitchen.promises_link"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-smooth hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              See our promises
            </a>
          </div>
        </div>
      </section>

      <KitchenSection />
    </div>
  );
}
