import { BrandMark } from "@/components/BrandMark";
import { SignInButton } from "@/components/InternetIdentity";
import { SteamSwirl } from "@/components/SteamSwirl";
import { PRIMARY_NAV, ROUTES, type RouteKey, useRoute } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Lock, Menu, X } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

const FOOTER_EXPLORE: RouteKey[] = ["menu", "promises", "weekend", "festivals"];
const FOOTER_MORE: RouteKey[] = ["meet-dabbu", "kitchen", "contact"];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "WhatsApp", href: "#" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms and Conditions", href: "#" },
];

const ROUTE_BY_KEY = new Map(ROUTES.map((r) => [r.key, r]));

function routeHref(key: RouteKey): string {
  return ROUTE_BY_KEY.get(key)?.href ?? "#/";
}

function routeLabel(key: RouteKey): string {
  return ROUTE_BY_KEY.get(key)?.label ?? "";
}

function Header() {
  const route = useRoute();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: route.key is the intended trigger
  useEffect(() => {
    setOpen(false);
  }, [route.key]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur transition-smooth",
        scrolled && "shadow-subtle",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a
          href="#/"
          data-ocid="nav.brand_link"
          aria-current={route.key === "home" ? "page" : undefined}
          className="rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          aria-label="Annapatram — home"
        >
          <BrandMark />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {PRIMARY_NAV.map((item) => {
            const active = route.key === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                data-ocid={`nav.${item.key}_link`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-sm font-medium transition-smooth hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "text-foreground" : "text-foreground/75",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent transition-smooth",
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#/owner"
            data-ocid="nav.owner_link"
            aria-current={route.key === "owner" ? "page" : undefined}
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-smooth hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:inline-flex"
          >
            <Lock className="size-3.5" aria-hidden="true" />
            Owner
          </a>
          <a
            href="#/contact"
            data-ocid="nav.primary_button"
            className="hidden rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:inline-flex"
          >
            Get Your Tiffin
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            data-ocid="nav.toggle"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-smooth hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-card px-5 pb-4 pt-2 lg:hidden"
        >
          {PRIMARY_NAV.map((item) => {
            const active = route.key === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                data-ocid={`nav.mobile.${item.key}_link`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-smooth hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "bg-secondary text-foreground" : "text-foreground",
                )}
              >
                {item.label}
                {active && (
                  <span
                    className="size-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
          <a
            href="#/owner"
            data-ocid="nav.mobile.owner_link"
            aria-current={route.key === "owner" ? "page" : undefined}
            className="mt-1 flex w-full items-center gap-2 rounded-lg border-t border-border px-3 py-3 text-left text-base font-medium text-muted-foreground transition-smooth hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Lock className="size-4" aria-hidden="true" />
            Owner sign-in
          </a>
        </nav>
      )}
    </header>
  );
}

function FooterLink({ routeKey }: { routeKey: RouteKey }) {
  return (
    <li>
      <a
        href={routeHref(routeKey)}
        data-ocid={`footer.${routeKey}_link`}
        className="text-primary-foreground/80 transition-smooth hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {routeLabel(routeKey)}
      </a>
    </li>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <SteamSwirl className="pointer-events-none absolute -right-6 top-6 h-24 w-32 opacity-20" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:px-8">
        <div>
          <BrandMark tone="inverse" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
            Warm, home-cooked thalis in Thermosteel tiffins — cooked with care
            in our SS 404 kitchen and delivered across the neighbourhood.
          </p>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {FOOTER_EXPLORE.map((key) => (
              <FooterLink key={key} routeKey={key} />
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Discover
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {FOOTER_MORE.map((key) => (
              <FooterLink key={key} routeKey={key} />
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Connect
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  data-ocid={`footer.${item.label.toLowerCase()}_link`}
                  className="inline-flex items-center gap-1.5 text-primary-foreground/80 transition-smooth hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {item.label}
                  <span className="rounded-full bg-primary-foreground/10 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-wide text-primary-foreground/50">
                    soon
                  </span>
                </a>
              </li>
            ))}
            {LEGAL_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  data-ocid={`footer.${item.label
                    .toLowerCase()
                    .replace(/\s+/g, "_")}_link`}
                  className="inline-flex items-center gap-1.5 text-primary-foreground/60 transition-smooth hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {item.label}
                  <span className="rounded-full bg-primary-foreground/10 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-wide text-primary-foreground/50">
                    soon
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#/owner"
                data-ocid="footer.owner_link"
                className="inline-flex items-center gap-1.5 text-primary-foreground/60 transition-smooth hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Lock className="size-3" aria-hidden="true" />
                Owner sign-in
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>© {year} Annapatram. Handcrafted with love in India.</p>
          <p>
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 transition-smooth hover:text-accent"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export { SignInButton };
