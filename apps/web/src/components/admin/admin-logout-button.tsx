"use client";

import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminLogoutButton() {
  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      window.location.href = "/admin/login";
      return;
    }

    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Failed to sign out");
      return;
    }

    toast.success("Signed out");
    window.location.href = "/admin/login";
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-xl border border-white/10 px-3 py-2.5 text-sm font-medium text-[#b5c0b8] transition hover:border-terracotta/50 hover:text-terracotta"
    >
      <LogOut className="h-4 w-4" />
      Sign Out
    </button>
  );
}
