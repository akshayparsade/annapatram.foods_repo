import { WhatsAppSection } from "@/components/WhatsAppSection";
import { ROUTES } from "@/lib/routes";
import { ArrowRight, CalendarHeart } from "lucide-react";

const CONTACT_HREF =
  ROUTES.find((r) => r.key === "contact")?.href ?? "#/contact";

export function WeekendPage() {
  return (
    <div data-ocid="weekend.page">
      <section
        aria-labelledby="weekend-page-heading"
        className="grain relative overflow-hidden bg-background"
      >
        <div className="mx-auto max-w-6xl px-5 pb-4 pt-16 md:px-8 md:pb-6 md:pt-24">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              <CalendarHeart className="size-3.5" aria-hidden="true" />
              Weekend specials
            </span>
          </div>
          <h1
            id="weekend-page-heading"
            className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl"
          >
            Weekends taste better when you pick the menu.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Our weekend specials are chosen by the community. Join the WhatsApp
            poll, vote for the meal you&apos;d love, and we&apos;ll cook the
            most-loved choice — then start your tiffin whenever you&apos;re
            ready.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_HREF}
              data-ocid="weekend.start_tiffin_button"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Start your tiffin
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#weekend"
              data-ocid="weekend.view_poll_link"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-smooth hover:border-accent hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              See this week&apos;s poll
            </a>
          </div>
        </div>
      </section>

      <WhatsAppSection />

      <section
        aria-labelledby="weekend-cta-heading"
        className="bg-card"
        data-ocid="weekend.cta_section"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-background p-6 shadow-subtle md:flex-row md:items-center md:p-10">
            <div className="max-w-xl">
              <h2
                id="weekend-cta-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl"
              >
                Ready for a warm weekend tiffin?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                Tell us your area and meal preference on the Contact page, and
                we&apos;ll help you start your tiffin.
              </p>
            </div>
            <a
              href={CONTACT_HREF}
              data-ocid="weekend.cta_button"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
