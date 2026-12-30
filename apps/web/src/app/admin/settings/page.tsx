import { COMPANY } from "@/data/site-data";

export default function AdminSettingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="border-b border-white/10 pb-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
          Configuration
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-white">Company Settings</h1>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-obsidian p-6">
          <p className="font-mono text-[11px] text-[#9aa69d] uppercase">Company Name</p>
          <p className="mt-2 font-heading text-lg font-bold text-white">{COMPANY.name}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-obsidian p-6">
          <p className="font-mono text-[11px] text-[#9aa69d] uppercase">Slogan</p>
          <p className="mt-2 font-heading text-lg font-bold text-lime-volt">{COMPANY.slogan}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-obsidian p-6">
          <p className="font-mono text-[11px] text-[#9aa69d] uppercase">Contact Email</p>
          <p className="mt-2 text-sm text-white">{COMPANY.email}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-obsidian p-6">
          <p className="font-mono text-[11px] text-[#9aa69d] uppercase">Location</p>
          <p className="mt-2 text-sm text-white">{COMPANY.location}</p>
        </div>
      </div>
    </div>
  );
}
