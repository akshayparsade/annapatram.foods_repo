import {
  Camera,
  Droplets,
  Lock,
  ShieldCheck,
  Sparkles,
  Thermometer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Pillar {
  icon: LucideIcon;
  title: string;
  line: string;
}

const PILLARS: Pillar[] = [
  {
    icon: Sparkles,
    title: "Clean preparation areas",
    line: "Food-grade SS 404 counters are scrubbed and sanitised before every service.",
  },
  {
    icon: ShieldCheck,
    title: "Safe food handling",
    line: "Trained staff cook in caps, aprons and gloves, in small fresh batches.",
  },
  {
    icon: Droplets,
    title: "Quality ingredients",
    line: "RO-purified water and everyday pantry staples — no preservatives, no MSG.",
  },
  {
    icon: Thermometer,
    title: "Hygiene at every step",
    line: "Daily deep-cleans, covered storage and temperature-aware packing.",
  },
];

export function KitchenSection() {
  return (
    <section
      id="kitchen"
      aria-labelledby="kitchen-heading"
      data-ocid="kitchen.section"
      className="scroll-mt-24 bg-card"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              Inside our kitchen
            </span>
            <h2
              id="kitchen-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
            >
              Good Food Starts Behind the Scenes.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Every tiffin begins in a kitchen we are proud to show you. From
              spotless preparation areas to careful food handling, here is the
              standard behind each meal.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar, i) => (
                <li
                  key={pillar.title}
                  data-ocid={`kitchen.pillar.${i + 1}`}
                  className="rounded-2xl border border-border bg-background p-5"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <pillar.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {pillar.line}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-elevated">
              <div className="relative">
                <img
                  src="/assets/generated/kitchen-ss404.dim_1200x900.jpg"
                  alt="A cook in apron, cap and gloves preparing fresh vegetables at a spotless stainless-steel SS 404 kitchen counter"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/80 px-3 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-wide text-background backdrop-blur">
                  <Camera className="size-3" aria-hidden="true" />
                  Illustrative preview
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Camera className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
                      CCTV kitchen access
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-wide text-accent-foreground">
                        <Lock className="size-2.5" aria-hidden="true" />
                        Coming soon
                      </span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      A proposed transparency initiative: access is available
                      only while your meal is being cooked. The image above is
                      an illustration, not a live stream.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  data-ocid="kitchen.watch_button"
                  className="mt-4 w-full cursor-not-allowed rounded-full border border-border bg-muted px-4 py-2.5 text-sm font-semibold text-muted-foreground"
                >
                  Watch live — coming soon
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
