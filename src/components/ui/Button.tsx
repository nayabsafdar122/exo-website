import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-electric/30 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "btn-grad text-white shadow-[0_10px_30px_-10px_rgba(255,77,109,0.75)] hover:shadow-[0_14px_44px_-8px_rgba(255,138,61,0.8)] hover:-translate-y-0.5",
  ghost: "text-white hover:text-cyan-electric",
  outline:
    "border border-white/15 bg-white/[0.06] text-white backdrop-blur hover:border-[#ff8a3d] hover:bg-[#ff8a3d]/10 hover:-translate-y-0.5",
};

function Shine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  arrow = true,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
}) {
  const content = (
    <>
      {variant === "primary" && <Shine />}
      <span className="relative">{children}</span>
      {arrow && <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(base, variants[variant], className)}>
        {content}
      </a>
    );
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {content}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {variant === "primary" && <Shine />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
