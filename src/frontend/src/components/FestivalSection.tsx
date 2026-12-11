import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

interface Festival {
  name: string;
  season: string;
  dish: string;
  note: string;
  image: string;
  alt: string;
}

const FESTIVALS: Festival[] = [
  {
    name: "Diwali Special Thali",
    season: "Autumn",
    dish: "Mithai & festive thali",
    note: "Assorted sweets, puris and a special paneer curry, lit by diyas.",
    image: "/assets/generated/festival-diwali.dim_1000x800.jpg",
    alt: "Diwali festive thali with puris, paneer curry, chole, kheer, mithai and lit diyas",
  },
  {
    name: "Ganesh Chaturthi Special",
    season: "Monsoon",
    dish: "Modak satvik spread",
    note: "Steamed modaks, sabudana khichdi and a gentle satvik thali.",
    image: "/assets/generated/festival-ganesh.dim_1000x800.jpg",
    alt: "Ganesh Chaturthi spread with modaks, puris, sabudana khichdi and coconut sweet",
  },
  {
    name: "Holi Special Menu",
    season: "Spring",
    dish: "Colour-day feast",
    note: "Thandai, gujiya and a bright, playful seasonal thali.",
    image: "/assets/generated/festival-holi.dim_1000x800.jpg",
    alt: "Holi spread with gujiya, thandai, puris and colourful seasonal thali",
  },
];

export function FestivalSection() {
  return (
    <section
      id="festival"
      aria-labelledby="festival-heading"
      data-ocid="festival.section"
      className="scroll-mt-24 bg-card"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Festival specials
              </span>
              <Badge
                variant="secondary"
                className="rounded-full font-mono text-[0.6rem] uppercase tracking-[0.15em]"
              >
                Sample content
              </Badge>
            </div>
            <h2
              id="festival-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
            >
              Celebrations Taste Better Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Festivals deserve more than an ordinary tiffin. On special days we
              cook a celebratory spread — a little extra love in every box.
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {FESTIVALS.map((f, i) => (
            <li
              key={f.name}
              data-ocid={`festival.item.${i + 1}`}
              className="group relative overflow-hidden rounded-[1.75rem] border border-border bg-background shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative overflow-hidden">
                <img
                  src={f.image}
                  alt={f.alt}
                  className="aspect-[5/4] w-full object-cover transition-smooth group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
                <span className="absolute right-3 top-3 inline-flex items-center rounded-full bg-accent px-3 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent-foreground shadow-subtle">
                  {f.season}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <h3 className="font-display text-xl font-semibold text-primary-foreground md:text-2xl">
                    {f.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary-foreground/85">
                    {f.dish}
                  </p>
                </div>
              </div>
              <div className="p-5 md:p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {f.note}
                </p>
                <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-muted-foreground">
                  Sample festival menu
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
