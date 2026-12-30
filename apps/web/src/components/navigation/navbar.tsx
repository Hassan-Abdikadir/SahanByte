"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { UI_COPY } from "@/data/site-data";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/locale-store";

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { locale, toggleLocale } = useLocaleStore();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const copy = UI_COPY[locale];

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: copy.nav.home },
    { href: "/about", label: copy.nav.about },
    { href: "/services", label: copy.nav.services },
    { href: "/solutions", label: copy.nav.solutions },
    { href: "/portfolio", label: copy.nav.portfolio },
    { href: "/products", label: copy.nav.products },
    { href: "/insights", label: copy.nav.insights },
    { href: "/contact", label: copy.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement Bar */}
      <div className="border-b border-lime-volt/15 bg-obsidian/95 px-4 py-1.5 text-center backdrop-blur-md">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[#d9e0da] uppercase">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-lime-volt align-middle" />
          {copy.announcement}
          <span className="mx-2 text-terracotta">/</span>
          <span className="text-lime-volt">Somaliland &amp; Global</span>
        </p>
      </div>

      {/* Main Nav */}
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 transition-all duration-300 sm:px-6 lg:px-8",
          scrolled ? "pt-2" : "pt-3",
        )}
      >
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5",
            scrolled
              ? "border-border bg-background/85 shadow-lg backdrop-blur-xl"
              : "border-border/60 bg-background/55 backdrop-blur-md",
          )}
        >
          <BrandLogo />

          <div className="hidden items-center gap-1 xl:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-lime-volt/15 text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Switch language"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-surface/70 px-2.5 font-mono text-[11px] font-semibold uppercase text-foreground transition hover:border-lime-volt/50"
            >
              <Globe className="h-3.5 w-3.5 text-lime-volt" />
              {locale}
            </button>

            {/* Theme toggle */}
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle color theme"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/70 text-foreground transition hover:border-lime-volt/50"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-lime-volt" />
                ) : (
                  <Moon className="h-4 w-4 text-obsidian" />
                )}
              </button>
            )}

            <Link
              href="/get-a-quote"
              className="hidden items-center gap-1.5 rounded-xl bg-lime-volt px-4 py-2 text-sm font-semibold text-obsidian transition hover:bg-lime-hover sm:inline-flex"
            >
              {copy.nav.quote}
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/70 text-foreground xl:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="mt-2 rounded-2xl border border-border bg-background/95 p-4 shadow-2xl backdrop-blur-xl xl:hidden"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      pathname === link.href
                        ? "bg-lime-volt/15 text-foreground"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/get-a-quote"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-lime-volt px-4 py-2.5 text-sm font-semibold text-obsidian"
              >
                {copy.nav.quote}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
