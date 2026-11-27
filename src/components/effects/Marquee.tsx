import { cn } from "@/lib/utils";

/** Seamless infinite horizontal ticker. Pauses on hover. */
export function Marquee({
  children,
  reverse,
  duration = 40,
  className,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  return (
    <div className={cn("group mask-fade-x flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0 items-center gap-4 pr-4 group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {children}
        <div aria-hidden className="flex items-center gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}
