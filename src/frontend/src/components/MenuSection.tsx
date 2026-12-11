import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/lib/routes";
import { ArrowRight, Info } from "lucide-react";

const contactHref =
  ROUTES.find((r) => r.key === "contact")?.href ?? "#/contact";

interface MenuCategory {
  title: string;
  tagline: string;
  description: string;
  ingredients: string[];
  image: string;
  alt: string;
}

const CATEGORIES: MenuCategory[] = [
  {
    title: "Regular Maharashtrian Thali",
    tagline: "Everyday comfort",
    description:
      "The thali we grew up with — soft phulkas, varan dal and a homely batata bhaji, finished with puran poli.",
    ingredients: [
      "Phulkas",
      "Varan dal",
      "Batata bhaji",
      "Koshimbir",
      "Rice",
      "Puran poli",
    ],
    image: "/assets/generated/menu-maharashtrian.dim_1200x900.jpg",
    alt: "Maharashtrian thali with phulkas, varan dal, batata bhaji, salad, rice and puran poli",
  },
  {
    title: "North Indian Meals",
    tagline: "Rich & hearty",
    description:
      "Buttery naan, slow-simmered dal makhani and paneer butter masala — a warming spread for the days you crave more.",
    ingredients: [
      "Butter naan",
      "Paneer butter masala",
      "Dal makhani",
      "Jeera rice",
      "Raita",
      "Gulab jamun",
    ],
    image: "/assets/generated/menu-north-indian.dim_1200x900.jpg",
    alt: "North Indian thali with naan, paneer butter masala, dal makhani, jeera rice, raita and gulab jamun",
  },
  {
    title: "Simple Homemade-Style Meals",
    tagline: "Light & familiar",
    description:
      "Two soft chapatis, yellow dal and a gentle seasonal sabzi — the quiet, no-fuss meal that feels like home.",
    ingredients: [
      "Chapatis",
      "Yellow dal",
      "Seasonal sabzi",
      "Steamed rice",
      "Curd",
    ],
    image: "/assets/generated/menu-homemade.dim_1200x900.jpg",
    alt: "Simple homemade meal with chapatis, yellow dal, seasonal sabzi, rice and curd",
  },
  {
    title: "Healthy Meal Options",
    tagline: "Wholesome & balanced",
    description:
      "Millet khichdi, sprouted moong and roasted vegetables — lighter plates that still keep you full and satisfied.",
    ingredients: [
      "Millet khichdi",
      "Sprouted moong salad",
      "Dal",
      "Roasted vegetables",
      "Brown rice",
    ],
    image: "/assets/generated/menu-healthy.dim_1200x900.jpg",
    alt: "Healthy Indian meal with millet khichdi, sprouted moong salad, dal, vegetables and brown rice",
  },
  {
    title: "Special Weekend Thali",
    tagline: "Saturday & Sunday",
    description:
      "A generous weekend feast — chole bhature, rajma chawal and a sweet finish to make the weekend feel special.",
    ingredients: [
      "Chole bhature",
      "Rajma chawal",
      "Paneer curry",
      "Puris",
      "Kheer",
    ],
    image: "/assets/generated/menu-weekend.dim_1200x900.jpg",
    alt: "Weekend feast thali with chole bhature, rajma chawal, paneer curry, puris and kheer",
  },
  {
    title: "Festival Specials",
    tagline: "Celebration plates",
    description:
      "On festival days we cook a celebratory spread with puris, mithai and a little extra love in every box.",
    ingredients: ["Puris", "Paneer curry", "Chole", "Kheer", "Assorted mithai"],
    image: "/assets/generated/menu-festival.dim_1200x900.jpg",
    alt: "Festival thali with puris, paneer curry, chole, kheer, mithai and a lit diya",
  },
];

export function MenuSection() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      data-ocid="menu.section"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              Explore our menu
            </span>
            <h2
              id="menu-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
            >
              Something Delicious Every Day
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Six ways to eat well through the week — from everyday comfort to
              festival feasts. Menus rotate daily, so this is a taste of the
              format.
            </p>
          </div>
          <Badge
            variant="secondary"
            className="rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em]"
          >
            Sample content
          </Badge>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <li
              key={c.title}
              data-ocid={`menu.item.${i + 1}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative overflow-hidden">
                <img
                  src={c.image}
                  alt={c.alt}
                  className="aspect-[4/3] w-full object-cover transition-smooth group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-card/95 px-2.5 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent-foreground shadow-subtle">
                  {c.tagline}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>

                <div className="mt-4">
                  <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    What&apos;s inside
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {c.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs text-foreground"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-auto flex items-center gap-1.5 pt-5 text-[0.7rem] text-muted-foreground">
                  <Info className="size-3.5 shrink-0" aria-hidden="true" />
                  Sample menu &amp; pricing for illustration
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-border bg-muted/40 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-lg font-semibold text-foreground">
              Want the full weekly rotation?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Every category above is sample content — real menus are shared
              weekly.
            </p>
          </div>
          <a
            href={contactHref}
            data-ocid="menu.primary_button"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore Menu
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
