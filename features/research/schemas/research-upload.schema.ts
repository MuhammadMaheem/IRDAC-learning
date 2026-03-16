import { z } from 'zod';

export const RESEARCH_CONTENT_TYPES = ['policy-insight', 'research-paper', 'brief'] as const;

const MAX_FILE_BYTES = 10 * 1024 * 1024;

const mediaFileSchema = z.custom<File>((value) => value instanceof File, 'Invalid file');

export const researchUploadSchema = z.object({
  title: z.string().trim().min(1, 'Research title is required').max(140, 'Title is too long'),
  summary: z
    .string()
    .trim()
    .min(1, 'Research summary is required')
    .max(4000, 'Summary is too long'),
  contentTypes: z.array(z.enum(RESEARCH_CONTENT_TYPES)).min(1, 'Select at least one content type'),
  mediaFiles: z
    .array(mediaFileSchema)
    .max(5, 'You can upload up to 5 files')
    .refine((files) => files.every((file) => file.size <= MAX_FILE_BYTES), {
      message: 'Each file must be 10MB or less',
    }),
  sourceUrls: z.array(z.string().url('Enter a valid URL')).max(5, 'You can add up to 5 URLs'),
});

export type ResearchUploadFormData = z.infer<typeof researchUploadSchema>;
