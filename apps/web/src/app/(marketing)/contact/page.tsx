import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { COMPANY } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sahanbyte Technologies.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let&apos;s start a"
        accent="conversation."
        description="Have a project idea, technical question, or partnership opportunity? Send us a message."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-3xl border border-border bg-surface p-6">
                <Mail className="h-5 w-5 text-lime-volt" />
                <h2 className="mt-4 font-heading text-lg font-bold text-foreground">Email</h2>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-1.5 block text-sm text-muted-foreground hover:text-lime-volt"
                >
                  {COMPANY.email}
                </a>
              </div>
              <div className="rounded-3xl border border-border bg-surface p-6">
                <MapPin className="h-5 w-5 text-terracotta" />
                <h2 className="mt-4 font-heading text-lg font-bold text-foreground">Location</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">{COMPANY.location}</p>
              </div>
              <div className="rounded-3xl border border-border bg-surface p-6">
                <MessageSquare className="h-5 w-5 text-lime-volt" />
                <h2 className="mt-4 font-heading text-lg font-bold text-foreground">
                  Response Window
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Every inquiry is reviewed directly by our engineering and operations team.
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
