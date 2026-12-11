import { cn } from "@/lib/utils";

/** Signature steam-swirl ornament: three curling saffron lines. */
export function SteamSwirl({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 48"
      aria-hidden="true"
      className={cn("text-accent", className)}
      fill="none"
    >
      {[10, 32, 54].map((x, i) => (
        <path
          key={x}
          d={`M${x} 44 C ${x - 8} 34, ${x + 8} 26, ${x} 16 C ${x - 6} 8, ${x + 4} 4, ${x} 2`}
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={animated ? "animate-steam-rise" : undefined}
          style={animated ? { animationDelay: `${i * 0.5}s` } : undefined}
        />
      ))}
    </svg>
  );
}
