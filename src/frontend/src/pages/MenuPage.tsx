import { MenuSection } from "@/components/MenuSection";
import { ROUTES } from "@/lib/routes";
import { ArrowRight } from "lucide-react";

const contactHref =
  ROUTES.find((r) => r.key === "contact")?.href ?? "#/contact";

export function MenuPage() {
  return (
    <div data-ocid="menu.page">
      <section
        aria-labelledby="menu-page-heading"
        data-ocid="menu.hero_section"
        className="border-b border-border bg-gradient-subtle"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              Our Menu
            </span>
            <h1
              id="menu-page-heading"
              className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl"
            >
              Home-style tiffins,{" "}
              <span className="text-gradient-primary">made fresh daily</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Six sample categories to show how we cook through the week — from
              everyday Maharashtrian comfort to weekend and festival feasts.
              Menus rotate daily, so this is a taste of the format.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={contactHref}
                data-ocid="menu.contact_button"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Start your tiffin
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <span className="rounded-full border border-border bg-card/70 px-3 py-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Sample content
              </span>
            </div>
          </div>
        </div>
      </section>

      <MenuSection />
    </div>
  );
}
