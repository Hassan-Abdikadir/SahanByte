import {
  Briefcase,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Layers,
  MessageSquare,
  Package,
  Receipt,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/layout/brand-logo";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin#services", label: "Services", icon: Layers },
  { href: "/admin#portfolio", label: "Projects", icon: FolderKanban },
  { href: "/admin#products", label: "Products", icon: Package },
  { href: "/admin#inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin#quotes", label: "Quotations", icon: Receipt },
  { href: "/admin#blog", label: "Blog & Insights", icon: FileText },
  { href: "/admin#team", label: "Team", icon: Users },
  { href: "/admin#careers", label: "Careers", icon: Briefcase },
  { href: "/admin#settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-obsidian-deep text-[#f3f5f1]">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-obsidian p-5 lg:flex">
        <BrandLogo />
        <p className="mt-8 px-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-lime-volt uppercase">
          Admin CMS
        </p>
        <nav className="mt-3 flex-1 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#b5c0b8] transition hover:bg-white/[0.06] hover:text-white"
            >
              <item.icon className="h-4 w-4 text-lime-volt" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-[#9aa69d]">
          Protected via Supabase Auth + NestJS RBAC.
        </div>
      </aside>
      <div className="flex-1 overflow-x-hidden">{children}</div>
    </div>
  );
}
