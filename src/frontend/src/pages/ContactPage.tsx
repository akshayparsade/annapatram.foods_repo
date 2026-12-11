import { EnquirySection } from "@/components/EnquirySection";
import { SteamSwirl } from "@/components/SteamSwirl";
import { ROUTES } from "@/lib/routes";
import { ArrowRight, MessageSquareHeart } from "lucide-react";

const MENU_HREF = ROUTES.find((r) => r.key === "menu")?.href ?? "#/menu";

export function ContactPage() {
  return (
    <div data-ocid="contact.page">
      <section
        aria-labelledby="contact-hero-heading"
        data-ocid="contact.hero"
        className="relative overflow-hidden bg-gradient-chat text-primary-foreground"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <MessageSquareHeart className="size-3.5" aria-hidden="true" />
                Contact
              </span>
              <h1
                id="contact-hero-heading"
                className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
              >
                Let&apos;s get your tiffin started.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
                Tell us a little about you and your meals. We&apos;ll reach out
                with the plan, timings and pricing for your area — no pressure,
                just a warm first tiffin.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#enquire"
                  data-ocid="contact.form_link"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  Fill the enquiry form
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={MENU_HREF}
                  data-ocid="contact.menu_link"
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

      <EnquirySection />
    </div>
  );
}
