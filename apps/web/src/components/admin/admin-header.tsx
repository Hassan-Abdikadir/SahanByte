"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  FolderKanban,
  LayoutDashboard,
  Layers,
  Menu,
  MessageSquare,
  Receipt,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { BrandLogo } from "@/components/layout/brand-logo";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/services", label: "Services", icon: Layers },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/quotes", label: "Quotations", icon: Receipt },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/90 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between">
        <BrandLogo compact />
        <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-lime-volt uppercase">
          Admin CMS
        </span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle admin menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 space-y-1 overflow-hidden border-t border-white/10 pt-3"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                    active ? "bg-lime-volt text-obsidian" : "text-[#b5c0b8] hover:bg-white/10"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <AdminLogoutButton />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
