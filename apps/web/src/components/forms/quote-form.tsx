"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteInput } from "@sahanbyte/validation";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { MAIN_SERVICES } from "@/data/site-data";
import { apiFetch } from "@/lib/api/client";

export function QuoteForm() {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
  });

  const onSubmit = async (data: QuoteInput) => {
    setSubmitting(true);
    try {
      await apiFetch("/quotes", {
        method: "POST",
        body: JSON.stringify(data),
      });
      toast.success("Quote request received! We will prepare a proposal shortly.");
      reset();
    } catch {
      toast.error(
        "Unable to reach the API server right now. Ensure the backend is running or email us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-lime-volt focus:ring-2 focus:ring-lime-volt/20";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl border border-border bg-surface p-7 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="font-mono text-xs font-semibold text-foreground uppercase">
            Full Name
          </label>
          <input {...register("fullName")} placeholder="Your full name" className={inputClass} />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-terracotta">{errors.fullName.message}</p>
          )}
        </div>
        <div>
          <label className="font-mono text-xs font-semibold text-foreground uppercase">
            Work Email
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="you@company.com"
            className={inputClass}
          />
          {errors.email && <p className="mt-1.5 text-xs text-terracotta">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="font-mono text-xs font-semibold text-foreground uppercase">
            Company / Organization
          </label>
          <input
            {...register("companyName")}
            placeholder="Optional"
            className={inputClass}
          />
        </div>
        <div>
          <label className="font-mono text-xs font-semibold text-foreground uppercase">
            Service Needed
          </label>
          <select {...register("serviceType")} className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {MAIN_SERVICES.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.serviceType && (
            <p className="mt-1.5 text-xs text-terracotta">{errors.serviceType.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="font-mono text-xs font-semibold text-foreground uppercase">
          Estimated Budget Range (Optional)
        </label>
        <input
          {...register("budget")}
          placeholder="e.g. Flexible / To be discussed"
          className={inputClass}
        />
      </div>

      <div>
        <label className="font-mono text-xs font-semibold text-foreground uppercase">
          Project Requirements
        </label>
        <textarea
          {...register("description")}
          rows={6}
          placeholder="Describe your goals, key features, users, and target timeline..."
          className={inputClass}
        />
        {errors.description && (
          <p className="mt-1.5 text-xs text-terracotta">{errors.description.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-volt px-7 py-4 text-sm font-bold text-obsidian transition hover:bg-lime-hover disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Request...
          </>
        ) : (
          <>
            Submit Quote Request
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
