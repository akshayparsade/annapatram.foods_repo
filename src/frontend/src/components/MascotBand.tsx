import { SteamSwirl } from "@/components/SteamSwirl";

const DABBU = {
  src: "/assets/generated/mascot-dabbu-leaf.dim_900x900.png",
  alt: "Dabbu the stainless-steel tiffin-box mascot waving, with a small green leaf on the lid",
  caption: "Warm & ready",
};

export function MascotBand() {
  return (
    <section
      id="dabbu"
      aria-labelledby="dabbu-heading"
      data-ocid="mascot.section"
      className="scroll-mt-24 bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.05fr] md:px-8 md:py-20">
        <div className="relative mx-auto w-full max-w-xs animate-float-soft sm:max-w-sm">
          <div className="relative rounded-2xl border border-primary-foreground/20 bg-card p-2 shadow-elevated">
            <SteamSwirl
              animated
              className="absolute -top-7 left-1/2 h-10 w-12 -translate-x-1/2"
            />
            <img
              src={DABBU.src}
              alt={DABBU.alt}
              className="aspect-square w-full rounded-xl object-cover"
              loading="lazy"
            />
            <p className="mt-1 rounded-full bg-primary px-3 py-1 text-center text-[0.68rem] font-semibold text-primary-foreground">
              Hey, I&apos;m Dabbu!
            </p>
          </div>
          <p className="mt-2 text-center font-mono text-[0.6rem] uppercase tracking-[0.15em] text-primary-foreground/60">
            {DABBU.caption}
          </p>
        </div>

        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Meet Dabbu
          </span>
          <h2
            id="dabbu-heading"
            className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            Meet Dabbu!
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-primary-foreground/85 md:text-lg">
            Your meal-time assistant — ask about our menus, how we cook, or let
            me help you pick the right tiffin.
          </p>
        </div>
      </div>
    </section>
  );
}
