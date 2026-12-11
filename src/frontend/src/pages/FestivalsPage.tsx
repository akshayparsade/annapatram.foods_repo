import { FestivalSpecials } from "@/components/FestivalSpecials";
import { ROUTES } from "@/lib/routes";
import { ArrowRight, CalendarHeart } from "lucide-react";

const CONTACT_HREF =
  ROUTES.find((route) => route.key === "contact")?.href ?? "#/contact";

export function FestivalsPage() {
  return (
    <div data-ocid="festivals.page">
      <section
        aria-labelledby="festivals-page-heading"
        className="relative overflow-hidden border-b border-border bg-gradient-subtle"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
            <CalendarHeart className="size-3.5" aria-hidden="true" />
            Festivals
          </span>
          <h1
            id="festivals-page-heading"
            className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl"
          >
            Festival Specials,{" "}
            <span className="text-gradient-primary">cooked with care.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            On special days we cook a celebratory spread — a little extra love
            in every Thermosteel tiffin. Start your tiffin and we&apos;ll share
            what&apos;s cooking for the next festival.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_HREF}
              data-ocid="festivals.primary_button"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-accent-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Start your tiffin
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_HREF}
              data-ocid="festivals.secondary_button"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-smooth hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Ask about festival meals
            </a>
          </div>
        </div>
      </section>

      <FestivalSpecials />
    </div>
  );
}
