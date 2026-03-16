import { z } from "zod";

export const applyAdvisorSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  linkedInUrl: z.string().url().optional().or(z.literal("")),
  websiteUrl: z.string().url().optional().or(z.literal("")),
  currentJobTitle: z.string().optional(),
  companyName: z.string().optional(),
  industry: z.string().optional(),
  areasOfExpertise: z.string().optional(),
  professionalBio: z.string().optional(),
  education: z.string().optional(),
  certifications: z.string().optional(),
  credentialsBio: z.string().optional(),
  hourlyRate: z.string().optional(),
  availabilityWeek: z.string().optional(),
  availabilityTime: z.string().optional(),
  timeZone: z.string().optional(),
});

export type ApplyAdvisorInput = z.infer<typeof applyAdvisorSchema>;
