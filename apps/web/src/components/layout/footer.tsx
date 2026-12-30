import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { COMPANY, MAIN_SERVICES } from "@/data/site-data";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-obsidian-deep text-[#e7ece8]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo className="[&_span]:text-white [&_span.text-lime-volt]:text-lime-volt" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9aa69d]">
              {COMPANY.shortDescription}
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#b9c4bc]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-terracotta" />
                <span>{COMPANY.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-lime-volt" />
                <a href={`mailto:${COMPANY.email}`} className="transition hover:text-lime-volt">
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#9aa69d]">
                {[
                  { label: "About Us", href: "/about" },
                  { label: "Our Team", href: "/team" },
                  { label: "Careers", href: "/careers" },
                  { label: "Insights", href: "/insights" },
                  { label: "FAQ", href: "/faq" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#9aa69d]">
                {MAIN_SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services#${service.slug}`}
                      className="transition hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#9aa69d]">
                <li>
                  <Link href="/solutions" className="transition hover:text-white">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="transition hover:text-white">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="transition hover:text-white">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition hover:text-white">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/login"
                    className="inline-flex items-center gap-1 text-terracotta transition hover:text-lime-volt"
                  >
                    Admin Portal
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#7d8980] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-[0.12em] uppercase">
            <span className="text-lime-volt">{COMPANY.slogan}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
