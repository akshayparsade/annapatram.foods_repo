import { DabbuChatPopover } from "@/components/DabbuChat";
import { useRoute } from "@/lib/routes";
import { MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Persistent floating entry point to Dabbu. Tapping the bubble opens a compact
 * chat popover in place; tapping again (or the close button) dismisses it.
 * Hidden on the Meet Dabbu page (where the full assistant already lives) and
 * on the owner dashboard.
 */
export function AskDabbuButton() {
  const route = useRoute();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hidden = route.key === "meet-dabbu" || route.key === "owner";

  // Close the popover when navigating to a page where the bubble is hidden.
  useEffect(() => {
    if (hidden) setOpen(false);
  }, [hidden]);

  // Escape closes the popover and returns focus to the bubble.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        containerRef.current
          ?.querySelector<HTMLButtonElement>("[data-ocid='dabbu.open_button']")
          ?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (hidden) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 md:bottom-7 md:right-7"
    >
      {open && <DabbuChatPopover onClose={() => setOpen(false)} />}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        data-ocid="dabbu.open_button"
        aria-label={
          open ? "Close Dabbu chat" : "Ask Dabbu, your meal-time assistant"
        }
        aria-expanded={open}
        className="group inline-flex items-center gap-2.5 rounded-full bg-primary py-2.5 pl-5 pr-2.5 text-sm font-semibold text-primary-foreground shadow-elevated transition-smooth hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_oklch(var(--shadow-color)/0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span className="hidden sm:inline">
          {open ? "Close chat" : "Ask Dabbu"}
        </span>
        <span className="relative flex size-10 items-center justify-center rounded-full bg-card">
          <img
            src="/assets/generated/mascot-dabbu-leaf.dim_900x900.png"
            alt=""
            aria-hidden="true"
            className="size-8 rounded-full object-cover"
          />
          <span className="absolute -right-0.5 -top-0.5 flex size-3 items-center justify-center rounded-full bg-accent ring-2 ring-primary">
            {open ? (
              <X className="size-2 text-accent-foreground" aria-hidden="true" />
            ) : (
              <MessageCircle
                className="size-2 text-accent-foreground"
                aria-hidden="true"
              />
            )}
          </span>
        </span>
      </button>
    </div>
  );
}
