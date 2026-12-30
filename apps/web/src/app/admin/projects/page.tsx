import { FolderKanban } from "lucide-react";

export default function AdminProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="border-b border-white/10 pb-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
          CMS Module
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-white">Projects</h1>
        <p className="mt-1.5 text-sm text-[#9aa69d]">
          Manage portfolio case studies stored in <code>public.&quot;Project&quot;</code>.
        </p>
      </div>
      <div className="mt-8 rounded-3xl border border-dashed border-white/15 bg-obsidian p-12 text-center">
        <FolderKanban className="mx-auto h-7 w-7 text-lime-volt" />
        <p className="mt-4 font-heading text-lg font-semibold text-white">
          No published projects yet
        </p>
        <p className="mt-2 text-sm text-[#9aa69d]">
          Add verified client projects once Supabase Auth admin keys are configured.
        </p>
      </div>
    </div>
  );
}
