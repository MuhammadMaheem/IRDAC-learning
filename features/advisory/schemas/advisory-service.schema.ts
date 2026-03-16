import { z } from "zod";

export const advisoryServiceSchema = z.object({
  title: z.string().min(1, "Title is required").max(140),
  description: z.string().min(1, "Description is required"),
  focusAreas: z.string().optional(),
  methodology: z.string().optional(),
  published: z.boolean().optional(),
  image: z.string().optional(),
});

export type AdvisoryServiceInput = z.infer<typeof advisoryServiceSchema>;
