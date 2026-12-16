import { z } from "zod";

const safeText = (max: number) => z.string().trim().min(1).max(max);
const secureUrl = z.string().trim().max(300).refine((value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch { return false; }
}, "Enter a secure HTTPS link.");
const optionalUrl = z.union([z.literal(""), secureUrl]).optional().transform((value) => value || undefined);

export const contactSchema = z.object({
  name: safeText(100),
  email: z.string().trim().email().max(254),
  company: safeText(120),
  serviceArea: z.enum(["invoice-reconciliation", "customer-operations", "freight-audit", "ap-exceptions", "supplier-reconciliation", "other", "not-sure"]),
  operationalProblem: safeText(4000),
  monthlyWorkload: z.enum(["under-100", "100-500", "501-2000", "over-2000", "unknown"]),
  privacyAcknowledged: z.literal(true),
  website: z.string().max(200).optional(),
  turnstileToken: z.string().max(2048).optional(),
}).strict();

export const careerSchema = z.object({
  name: safeText(100),
  email: z.string().trim().email().max(254),
  role: safeText(120),
  experience: safeText(2000),
  linkedin: optionalUrl,
  portfolio: optionalUrl,
  privacyAcknowledged: z.literal(true),
  website: z.string().max(200).optional(),
  turnstileToken: z.string().max(2048).optional(),
}).strict();

export const supportSchema = z.object({
  name: safeText(100),
  email: z.string().trim().email().max(254),
  category: z.enum(["account-access", "technical-issue", "service-question", "other"]),
  subject: safeText(160),
  details: safeText(3000),
  privacyAcknowledged: z.literal(true),
  website: z.string().max(200).optional(),
  turnstileToken: z.string().max(2048).optional(),
}).strict();

export type ContactSubmission = z.infer<typeof contactSchema>;
export type CareerSubmission = z.infer<typeof careerSchema>;
export type SupportSubmission = z.infer<typeof supportSchema>;
