import { SteamSwirl } from "@/components/SteamSwirl";
import { TrustSection } from "@/components/TrustSection";
import { ROUTES } from "@/lib/routes";
import { ArrowRight, UtensilsCrossed } from "lucide-react";

const CONTACT_HREF =
  ROUTES.find((r) => r.key === "contact")?.href ?? "#/contact";

export function PromisesPage() {
  return (
    <div data-ocid="promises.page">
      <section
        aria-labelledby="promises-hero-heading"
        data-ocid="promises.hero"
        className="relative overflow-hidden bg-gradient-chat text-primary-foreground"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <UtensilsCrossed className="size-3.5" aria-hidden="true" />
                Our Promises
              </span>
              <h1
                id="promises-hero-heading"
                className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
              >
                The standards behind every tiffin.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
                Warm food, clean water, a hygienic kitchen and honest service —
                these are not extras. They are the reason Annapatram exists.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_HREF}
                  data-ocid="promises.start_tiffin_button"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  Start your tiffin
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={ROUTES.find((r) => r.key === "menu")?.href ?? "#/menu"}
                  data-ocid="promises.menu_link"
                  className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3 text-sm font-medium text-primary-foreground transition-smooth hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Explore the menu
                </a>
              </div>
            </div>
            <SteamSwirl className="hidden h-16 w-24 shrink-0 text-accent/80 md:block" />
          </div>
        </div>
      </section>

      <TrustSection />

      <section
        aria-labelledby="promises-cta-heading"
        data-ocid="promises.cta"
        className="bg-card"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col items-start gap-6 rounded-3xl border border-border bg-background p-8 shadow-subtle md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2
                id="promises-cta-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl"
              >
                Ready to taste the difference?
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                Tell us your area and meal preference, and we will help you
                start a tiffin that fits your day.
              </p>
            </div>
            <a
              href={CONTACT_HREF}
              data-ocid="promises.cta_button"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Start your tiffin
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
