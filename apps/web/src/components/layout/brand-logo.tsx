import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)}>
      <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-lime-volt/25 bg-[#090c0a] shadow-[0_0_24px_rgba(213,241,106,0.12)] transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/logos/short-logo.png"
          alt="Sahanbyte Technologies logo"
          fill
          className="object-cover"
          priority
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-lg font-bold tracking-tight text-foreground">
            Sahan<span className="text-lime-volt">byte</span>
          </span>
          <span className="font-mono text-[9px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
            Technologies
          </span>
        </div>
      )}
    </Link>
  );
}
