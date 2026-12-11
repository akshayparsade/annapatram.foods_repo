import { Badge } from "@/components/ui/badge";
import { MessageCircle, Vote } from "lucide-react";

/**
 * Single configurable WhatsApp destination. Replace this placeholder with the
 * real community invite link when it is supplied — no phone number is invented.
 */
const WHATSAPP_COMMUNITY_LINK = "https://wa.me/";

const POLL_OPTIONS = [
  { label: "Special Maharashtrian Thali", votes: 58 },
  { label: "Paneer Special Meal", votes: 46 },
  { label: "Regional Food Special", votes: 39 },
  { label: "Traditional Festive Meal", votes: 27 },
];

const TOTAL_VOTES = POLL_OPTIONS.reduce((sum, opt) => sum + opt.votes, 0);

export function WhatsAppSection() {
  return (
    <section
      id="weekend"
      aria-labelledby="poll-heading"
      data-ocid="poll.section"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              You choose the weekend
            </span>
            <Badge
              variant="secondary"
              className="rounded-full font-mono text-[0.6rem] uppercase tracking-[0.15em]"
            >
              Sample poll
            </Badge>
          </div>
          <h2
            id="poll-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
          >
            Your Weekend. Your Choice.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Every week we share a poll in our WhatsApp community with a few
            weekend specials. Members tap the meal they&apos;d love to eat, and
            the most-loved choice becomes the weekend menu. It&apos;s a simple,
            open way to have a say in what we cook.
          </p>

          <ol className="mt-7 space-y-3">
            {[
              "Join the community with the button below.",
              "Vote for your favourite weekend special in the poll.",
              "We cook the most-loved meal and share the menu.",
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-[0.65rem] font-semibold text-accent-foreground">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-foreground/80">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <a
            href={WHATSAPP_COMMUNITY_LINK}
            target="_blank"
            rel="noreferrer"
            data-ocid="poll.whatsapp_button"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-success px-6 py-3.5 text-sm font-semibold text-success-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Join Our WhatsApp Community
          </a>
          <p className="mt-3 text-xs text-muted-foreground">
            Opens WhatsApp. Polls are shared in the community — no live poll is
            connected on this page.
          </p>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="rounded-3xl border border-border bg-card p-4 shadow-elevated">
            <div className="flex items-center gap-3 border-b border-border pb-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-success/15 text-success">
                <MessageCircle className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  Annapatram Weekend Poll
                </p>
                <p className="text-xs text-muted-foreground">
                  WhatsApp community
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl rounded-tl-sm bg-secondary p-4">
              <p className="flex items-center gap-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-wide text-accent-foreground">
                <Vote className="size-3.5" aria-hidden="true" />
                Poll · This weekend
              </p>
              <p className="mt-2 text-sm font-semibold text-foreground">
                What should we cook this Saturday?
              </p>
              <ul className="mt-3 space-y-2">
                {POLL_OPTIONS.map((opt) => {
                  const pct = Math.round((opt.votes / TOTAL_VOTES) * 100);
                  return (
                    <li key={opt.label}>
                      <div className="relative overflow-hidden rounded-lg border border-border bg-card px-3 py-2">
                        <div
                          className="absolute inset-y-0 left-0 bg-accent/20"
                          style={{ width: `${pct}%` }}
                          aria-hidden="true"
                        />
                        <div className="relative flex items-center justify-between gap-2">
                          <span className="min-w-0 truncate text-xs font-medium text-foreground">
                            {opt.label}
                          </span>
                          <span className="shrink-0 font-mono text-[0.65rem] text-muted-foreground">
                            {pct}%
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-[0.65rem] text-muted-foreground">
                Tap to vote · {TOTAL_VOTES} votes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
