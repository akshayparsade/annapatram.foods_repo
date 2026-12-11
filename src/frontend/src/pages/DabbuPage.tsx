import { DabbuChat } from "@/components/DabbuChat";
import { MascotBand } from "@/components/MascotBand";

export function DabbuPage() {
  return (
    <div data-ocid="meet-dabbu.page">
      <MascotBand />
      <section
        aria-labelledby="dabbu-chat-heading"
        data-ocid="dabbu.section"
        className="bg-background"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
              Chat with Dabbu
            </span>
            <h2
              id="dabbu-chat-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Ask me anything about Annapatram
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              From our sample menus to how we cook, I&apos;m here to help you
              choose the tiffin that fits your day.
            </p>
          </div>
          <div className="mt-10">
            <DabbuChat />
          </div>
        </div>
      </section>
    </div>
  );
}
