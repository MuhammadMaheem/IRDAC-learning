import { z } from "zod";

export const researchUploadServerSchema = z.object({
  title: z.string().trim().min(1, "Research title is required").max(140, "Title is too long"),
  summary: z.string().trim().min(1, "Research summary is required").max(4000, "Summary is too long"),
  contentTypes: z.array(z.enum(["policy_insight", "research_paper", "brief"])).min(1, "Select at least one content type"),
  sourceUrls: z.array(z.string().url("Enter a valid URL")).max(5).optional(),
});

export type ResearchUploadServerData = z.infer<typeof researchUploadServerSchema>;
