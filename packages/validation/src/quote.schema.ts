import { z } from "zod";

export const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  companyName: z.string().trim().max(150).optional().or(z.literal("")),
  serviceType: z.string().trim().min(2, "Please select a service").max(120),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  description: z
    .string()
    .trim()
    .min(20, "Please describe your project requirements (min 20 characters)")
    .max(6000),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
