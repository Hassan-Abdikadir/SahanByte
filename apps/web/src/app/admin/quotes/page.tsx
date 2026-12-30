import { Receipt } from "lucide-react";

export default function AdminQuotesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="border-b border-white/10 pb-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
          Sales &amp; Proposals
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-white">Quotations</h1>
        <p className="mt-1.5 text-sm text-[#9aa69d]">
          Protected endpoint: <code>GET /api/v1/admin/quotes</code> (SUPER_ADMIN, ADMIN,
          SALES_MANAGER).
        </p>
      </div>
      <div className="mt-8 rounded-3xl border border-dashed border-white/15 bg-obsidian p-12 text-center">
        <Receipt className="mx-auto h-7 w-7 text-lime-volt" />
        <p className="mt-4 font-heading text-lg font-semibold text-white">
          Sign in to view quotation requests
        </p>
        <p className="mt-2 text-sm text-[#9aa69d]">
          Incoming quote requests submitted on <code>/get-a-quote</code> are stored securely in
          PostgreSQL.
        </p>
      </div>
    </div>
  );
}
