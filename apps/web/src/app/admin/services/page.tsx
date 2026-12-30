import { MAIN_SERVICES } from "@/data/site-data";

export default function AdminServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="border-b border-white/10 pb-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
          CMS Module
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-white">Services</h1>
        <p className="mt-1.5 text-sm text-[#9aa69d]">
          Core engineering services seeded in PostgreSQL (<code>public.&quot;Service&quot;</code>).
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {MAIN_SERVICES.map((service) => (
          <div
            key={service.slug}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-obsidian p-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-lime-volt">{service.number}</span>
                <h2 className="font-heading text-lg font-bold text-white">{service.title}</h2>
              </div>
              <p className="mt-1.5 text-sm text-[#9aa69d]">{service.description}</p>
            </div>
            <span className="inline-flex w-fit shrink-0 rounded-full border border-lime-volt/30 bg-lime-volt/10 px-3 py-1 font-mono text-[10px] font-semibold text-lime-volt uppercase">
              Published
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
