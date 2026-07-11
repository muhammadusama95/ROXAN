import { z } from "zod";

/** Shared by the client form and the server API route (single source of truth). */
export const leadSchema = z.object({
  name: z.string().trim().min(1, { message: "We'll need your name to set up the call." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Which email should we use?" })
    .email({ message: "That email doesn't look right — mind checking it?" }),
  company: z.string().trim().min(1, { message: "Which company are you booking for?" }),
  role: z.enum(
    ["coo", "cio-cto", "cfo", "ceo", "director-transformation", "other"],
    { message: "Pick the closest role." }
  ),
  note: z.string().trim().max(1000).optional(),
  // Honeypot — must stay empty (basic spam defense; never shown to users).
  website: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const roleOptions = [
  { value: "coo", label: "COO / VP Operations" },
  { value: "cio-cto", label: "CIO / CTO" },
  { value: "cfo", label: "CFO" },
  { value: "ceo", label: "CEO" },
  { value: "director-transformation", label: "Director, Transformation" },
  { value: "other", label: "Other" },
] as const;
