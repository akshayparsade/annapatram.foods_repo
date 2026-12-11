import { ROUTES, type RouteKey } from "@/lib/routes";
import {
  ArrowUpRight,
  CalendarHeart,
  ChefHat,
  MessageCircleHeart,
  Salad,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ExploreCard {
  key: RouteKey;
  icon: LucideIcon;
  eyebrow: string;
  blurb: string;
}

const CARDS: ExploreCard[] = [
  {
    key: "menu",
    icon: UtensilsCrossed,
    eyebrow: "Six categories",
    blurb:
      "From everyday Maharashtrian thalis to festival feasts — see the full rotation.",
  },
  {
    key: "promises",
    icon: ShieldCheck,
    eyebrow: "Seven promises",
    blurb:
      "Warm food, RO water, a hygienic SS 404 kitchen and Thermosteel tiffins.",
  },
  {
    key: "weekend",
    icon: CalendarHeart,
    eyebrow: "You choose",
    blurb: "Vote for next weekend's special in our WhatsApp community poll.",
  },
  {
    key: "festivals",
    icon: Sparkles,
    eyebrow: "Celebration plates",
    blurb:
      "Diwali, Ganesh Chaturthi and Holi spreads cooked with a little extra love.",
  },
  {
    key: "meet-dabbu",
    icon: MessageCircleHeart,
    eyebrow: "Your assistant",
    blurb: "Chat with Dabbu to pick a tiffin and get your questions answered.",
  },
  {
    key: "kitchen",
    icon: ChefHat,
    eyebrow: "Behind the scenes",
    blurb: "The clean, careful kitchen standard behind every single meal.",
  },
  {
    key: "contact",
    icon: Salad,
    eyebrow: "Start here",
    blurb: "Share a few details and we'll plan your first tiffin — on us.",
  },
];

const ROUTE_BY_KEY = new Map(ROUTES.map((r) => [r.key, r]));

export function ExploreCards() {
  return (
    <section
      aria-labelledby="explore-heading"
      data-ocid="explore.section"
      className="scroll-mt-24 bg-card"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              Find your way around
            </span>
            <h2
              id="explore-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Everything Annapatram, One Tap Away.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
              Explore the menu, the promises behind every meal, weekend and
              festival specials, our kitchen and Dabbu — each on its own page.
            </p>
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, i) => {
            const route = ROUTE_BY_KEY.get(card.key);
            if (!route) return null;
            return (
              <li key={card.key} className="min-w-0">
                <a
                  href={route.href}
                  data-ocid={`explore.card.${i + 1}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-subtle transition-smooth hover:-translate-y-1 hover:border-accent/60 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-smooth group-hover:bg-primary/15">
                      <card.icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-muted-foreground/60 transition-smooth group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-4 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-accent-foreground">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                    {route.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {card.blurb}
                  </p>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
