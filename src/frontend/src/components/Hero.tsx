import { SteamSwirl } from "@/components/SteamSwirl";
import { ArrowRight, MessageCircle } from "lucide-react";

function scrollToId(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const HIGHLIGHTS = [
  { k: "Fresh", v: "cooked daily" },
  { k: "Hygienic", v: "SS 404 kitchen" },
  { k: "Warm", v: "Thermosteel tiffins" },
];

export function Hero() {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      data-ocid="hero.section"
      className="grain relative scroll-mt-24 overflow-hidden bg-gradient-subtle"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.02fr_0.98fr] md:gap-10 md:px-8 md:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            Home-style tiffin service - Nagpur
          </span>

          <p className="mt-6 font-display text-lg font-semibold italic text-primary md:text-xl">
            Not Just Another Tiffin.
          </p>

          <h1
            id="hero-heading"
            className="mt-2 font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Everyday meals that
            <br />
            <span className="text-primary">deserve more than convenience.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            Fresh, thoughtfully prepared Indian food made with real care for
            taste, hygiene and quality — the kind of meal you would happily cook
            for your own family.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToId("menu")}
              data-ocid="hero.primary_button"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Explore Our Meals
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId("enquire")}
              data-ocid="hero.secondary_button"
              className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-card px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-smooth hover:-translate-y-0.5 hover:border-accent hover:shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Join Our Meal Community
            </button>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {HIGHLIGHTS.map((s) => (
              <div key={s.v}>
                <dt className="font-display text-xl font-bold text-primary">
                  {s.k}
                </dt>
                <dd className="text-xs uppercase tracking-wide text-muted-foreground">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-elevated">
            <img
              src="/assets/generated/hero-thali.dim_1200x1000.jpg"
              alt="A traditional Indian thali with rotis, dal, sabzi, rice, salad and a sweet"
              className="aspect-[6/5] w-full object-cover"
              loading="eager"
            />
          </div>

          <div className="absolute -bottom-8 -left-4 w-40 animate-float-soft sm:w-48 md:-left-10">
            <div className="relative rounded-2xl border border-border bg-card p-2 shadow-elevated">
              <SteamSwirl
                animated
                className="absolute -top-7 left-1/2 h-10 w-12 -translate-x-1/2"
              />
              <img
                src="/assets/generated/mascot-dabbu.dim_900x900.png"
                alt="Dabbu, the friendly Annapatram tiffin-box mascot"
                className="w-full rounded-xl"
              />
              <p className="mt-1 rounded-full bg-primary px-3 py-1 text-center text-[0.68rem] font-semibold text-primary-foreground">
                Hey, I&apos;m Dabbu!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
