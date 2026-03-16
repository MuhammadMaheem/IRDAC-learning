import { z } from "zod";

export const advisoryInquirySchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().min(1, "Message is required"),
  advisoryServiceId: z.string().uuid().optional(),
});

export type AdvisoryInquiryInput = z.infer<typeof advisoryInquirySchema>;
