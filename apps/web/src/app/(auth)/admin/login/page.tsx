"use client";

import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/layout/brand-logo";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        toast.info(
          "Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable live admin sign-in.",
        );
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("Signed in successfully.");
      window.location.href = "/admin";
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-grid-pattern flex min-h-screen items-center justify-center bg-obsidian-deep px-4 py-12 text-[#f3f5f1]">
      <div className="w-full max-w-md rounded-3xl border border-lime-volt/25 bg-obsidian p-8 shadow-[0_32px_90px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/30 bg-terracotta/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-terracotta uppercase">
            <Lock className="h-3 w-3" />
            Protected
          </span>
        </div>

        <h1 className="mt-8 font-heading text-2xl font-bold text-white">Admin Portal Sign In</h1>
        <p className="mt-2 text-sm text-[#9aa69d]">
          Authorized Sahanbyte Technologies personnel only. Public registration is disabled.
        </p>

        <form onSubmit={handleLogin} className="mt-7 space-y-4">
          <div>
            <label className="font-mono text-[11px] font-semibold text-[#c7d1c9] uppercase">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sahanbyte.com"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-obsidian-deep px-4 py-3 text-sm text-white outline-none transition focus:border-lime-volt"
            />
          </div>

          <div>
            <label className="font-mono text-[11px] font-semibold text-[#c7d1c9] uppercase">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-obsidian-deep px-4 py-3 text-sm text-white outline-none transition focus:border-lime-volt"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lime-volt px-5 py-3.5 text-sm font-bold text-obsidian transition hover:bg-lime-hover disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" />
            {loading ? "Verifying..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-white/10 pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#9aa69d] transition hover:text-lime-volt"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
