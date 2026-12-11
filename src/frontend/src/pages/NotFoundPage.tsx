import { ArrowLeft, Compass } from "lucide-react";

export function NotFoundPage() {
  return (
    <div
      data-ocid="notfound.page"
      className="mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center md:px-8 md:py-32"
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
        <Compass className="size-3.5" aria-hidden="true" />
        404
      </span>
      <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
        This page wandered off the thali.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
        We couldn&apos;t find the page you were looking for. It may have moved,
        or the link might be a little off. Let&apos;s get you back to the good
        stuff.
      </p>
      <a
        href="#/"
        data-ocid="notfound.home_link"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to home
      </a>
    </div>
  );
}
