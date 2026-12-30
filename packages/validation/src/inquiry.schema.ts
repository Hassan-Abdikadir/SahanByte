import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Subject is required").max(200),
  message: z.string().trim().min(10, "Please share a few details about your request").max(5000),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
