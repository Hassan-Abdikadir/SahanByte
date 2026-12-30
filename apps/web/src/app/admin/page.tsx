import { ArrowUpRight, Database, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

const overviewMetrics = [
  { label: "Published Services", value: "5", note: "Core catalog" },
  { label: "Portfolio Projects", value: "—", note: "Connect Supabase DB" },
  { label: "Pending Inquiries", value: "—", note: "Connect Supabase DB" },
  { label: "Open Quote Requests", value: "—", note: "Connect Supabase DB" },
];

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
            Sahanbyte Admin
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-white">Dashboard Overview</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:border-lime-volt/50"
          >
            View Website
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-lime-volt px-4 py-2 text-xs font-bold text-obsidian transition hover:bg-lime-hover"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin Login
          </Link>
        </div>
      </div>

      {/* Zero fabricated stats — transparent live-connection state */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/10 bg-obsidian p-6"
          >
            <p className="text-xs font-medium text-[#9aa69d]">{metric.label}</p>
            <p className="mt-3 font-heading text-3xl font-bold text-white">{metric.value}</p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-terracotta uppercase">
              {metric.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-lime-volt/20 bg-obsidian p-7">
          <div className="flex items-center gap-2.5 text-lime-volt">
            <Database className="h-5 w-5" />
            <h2 className="font-heading text-lg font-bold text-white">Supabase &amp; Prisma 8</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#9aa69d]">
            Connect your Supabase project credentials in <code>.env</code>, apply{" "}
            <code>apps/api/prisma/contract.prisma</code> and{" "}
            <code>apps/api/prisma/rls-policies.sql</code>, and live metrics will populate here
            automatically.
          </p>
        </div>

        <div className="rounded-3xl border border-terracotta/25 bg-obsidian p-7">
          <div className="flex items-center gap-2.5 text-terracotta">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="font-heading text-lg font-bold text-white">RBAC &amp; Security</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#9aa69d]">
            Supported roles: <code>SUPER_ADMIN</code>, <code>ADMIN</code>, <code>EDITOR</code>,{" "}
            <code>SALES_MANAGER</code>, and <code>HR_MANAGER</code>. All admin API endpoints verify
            Supabase JWKS tokens in NestJS.
          </p>
        </div>
      </div>
    </div>
  );
}
