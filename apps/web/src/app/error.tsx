"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
        Unexpected Error
      </p>
      <h2 className="mt-4 font-heading text-3xl font-bold text-foreground sm:text-4xl">
        Something went wrong.
      </h2>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        We could not load this content right now. Please try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-7 rounded-2xl bg-lime-volt px-6 py-3 text-sm font-bold text-obsidian transition hover:bg-lime-hover"
      >
        Try Again
      </button>
    </div>
  );
}
