"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@sahanbyte/validation";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api/client";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    setSubmitting(true);
    try {
      await apiFetch("/contacts", {
        method: "POST",
        body: JSON.stringify(data),
      });
      toast.success("Message sent! Our team will get back to you soon.");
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
          <input {...register("name")} placeholder="Your full name" className={inputClass} />
          {errors.name && <p className="mt-1.5 text-xs text-terracotta">{errors.name.message}</p>}
        </div>
        <div>
          <label className="font-mono text-xs font-semibold text-foreground uppercase">
            Email Address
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

      <div>
        <label className="font-mono text-xs font-semibold text-foreground uppercase">Subject</label>
        <input
          {...register("subject")}
          placeholder="How can we help you?"
          className={inputClass}
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-terracotta">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label className="font-mono text-xs font-semibold text-foreground uppercase">Message</label>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Tell us about your project or inquiry..."
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-terracotta">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-volt px-6 py-4 text-sm font-bold text-obsidian transition hover:bg-lime-hover disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
