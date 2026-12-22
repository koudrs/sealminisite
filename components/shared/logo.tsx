import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

/** The logo is just the word "Seal". */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={SITE.name}
      className={cn(
        "inline-block font-heading text-3xl font-extrabold leading-none tracking-tighter text-primary",
        className
      )}
    >
      Seal
    </span>
  );
}
