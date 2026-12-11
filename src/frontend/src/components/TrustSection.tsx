import { SteamSwirl } from "@/components/SteamSwirl";
import {
  Camera,
  Droplets,
  Gift,
  HeartHandshake,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Soup,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Value {
  icon: LucideIcon;
  title: string;
  line: string;
}

const VALUES: Value[] = [
  {
    icon: Leaf,
    title: "Freshness first",
    line: "Cooked in small batches each day, never reheated from yesterday.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene you can trust",
    line: "A clean, food-grade kitchen and careful handling at every step.",
  },
  {
    icon: Sparkles,
    title: "Real taste",
    line: "Balanced, home-style seasoning — flavour over shortcuts.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-focused",
    line: "We listen, adjust and cook the way your family likes it.",
  },
];

interface Promise {
  icon: LucideIcon;
  title: string;
  line: string;
}

const PROMISES: Promise[] = [
  {
    icon: Soup,
    title: "Warm Food",
    line: "Packed hot and sealed so it reaches you steaming.",
  },
  {
    icon: Droplets,
    title: "RO-Purified Water",
    line: "Every curry, dal and dough uses RO-filtered water.",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Kitchen",
    line: "Food-grade stainless steel, cleaned and sanitised daily.",
  },
  {
    icon: UtensilsCrossed,
    title: "Thermosteel Tiffin Boxes",
    line: "Insulated boxes keep each course at its best.",
  },
  {
    icon: Gift,
    title: "Weekend & Festival Specials",
    line: "Extra-special meals on festivals and weekends.",
  },
  {
    icon: MessageCircle,
    title: "Weekend Meal Selection",
    line: "Vote for next weekend's menu right in your chat.",
  },
  {
    icon: Camera,
    title: "Kitchen Transparency",
    line: "A planned initiative — live kitchen access where implemented, subject to privacy and security controls.",
  },
];

export function TrustSection() {
  return (
    <>
      <section
        id="why-us"
        aria-labelledby="why-heading"
        data-ocid="why.section"
        className="scroll-mt-24 bg-card"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              Why Annapatram
            </span>
            <h2
              id="why-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
            >
              More Than Just a Meal
            </h2>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Everyday food should feel considered, not convenient. We treat
              quality, hygiene, freshness and service as the whole point — not
              the extras.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <li
                key={v.title}
                data-ocid={`why.item.${i + 1}`}
                className="group flex flex-col rounded-2xl border border-border bg-background p-6 shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-smooth group-hover:bg-primary/15">
                  <v.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                  {v.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {v.line}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="promises"
        aria-labelledby="promise-heading"
        data-ocid="trust.section"
        className="scroll-mt-24 bg-background"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
                Our USPs
              </span>
              <h2
                id="promise-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
              >
                Our Promise, In Every Meal
              </h2>
              <p className="mt-4 text-base text-muted-foreground md:text-lg">
                Trust is built one meal at a time. Here is exactly what you can
                count on, every single day.
              </p>
            </div>
            <SteamSwirl className="hidden h-12 w-16 shrink-0 md:block" />
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((p, i) => (
              <li
                key={p.title}
                data-ocid={`trust.item.${i + 1}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground transition-smooth group-hover:bg-accent/25">
                  <p.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {p.line}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
