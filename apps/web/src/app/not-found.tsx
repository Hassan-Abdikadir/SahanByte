import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-grid-pattern flex min-h-screen flex-col items-center justify-center bg-obsidian-deep px-4 text-center text-white">
      <p className="font-mono text-sm font-semibold tracking-[0.25em] text-lime-volt uppercase">
        Error 404
      </p>
      <h1 className="mt-4 font-heading text-5xl font-bold tracking-tight sm:text-6xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#9aa69d]">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-lime-volt px-6 py-3.5 text-sm font-bold text-obsidian transition hover:bg-lime-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
