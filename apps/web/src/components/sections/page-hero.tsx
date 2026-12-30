import { cn } from "@/lib/utils/cn";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  className?: string;
}

export function PageHero({ eyebrow, title, accent, description, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "bg-grid-pattern relative overflow-hidden border-b border-border py-20 sm:py-28",
        className,
      )}
    >
      <div className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-lime-volt/10 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-terracotta/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-lime-volt/30 bg-lime-volt/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.18em] text-foreground uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-volt" />
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-4xl font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          {title}{" "}
          {accent && <span className="text-lime-volt">{accent}</span>}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  );
}
