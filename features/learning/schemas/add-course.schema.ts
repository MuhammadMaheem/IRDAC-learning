import { z } from 'zod';

export const COURSE_TYPE_OPTIONS = ['Course Type', 'Course', 'Webinar', 'Workshop'] as const;

export const COURSE_CATEGORY_OPTIONS = [
  'Category',
  'Insurance',
  'Finance',
  'Policy',
  'Leadership',
] as const;

const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

const thumbnailSchema = z
  .custom<File | null>((value) => value === null || value instanceof File, 'Invalid thumbnail file')
  .refine(
    (value) => value === null || ACCEPTED_IMAGE_TYPES.includes(value.type),
    'Thumbnail must be PNG, JPG, or GIF'
  )
  .refine(
    (value) => value === null || value.size <= MAX_FILE_BYTES,
    'Thumbnail must be 5MB or less'
  );

export const addCourseSchema = z.object({
  title: z.string().trim().min(1, 'Course/Webinar title is required').max(140, 'Title is too long'),
  instructorName: z
    .string()
    .trim()
    .min(1, 'Instructor name is required')
    .max(80, 'Instructor name is too long'),
  thumbnail: thumbnailSchema,
  durationHours: z.string().trim().min(1, 'Hours are required'),
  durationMinutes: z.string().trim().min(1, 'Minutes are required'),
  courseType: z.string().trim().min(1, 'Course type is required'),
  category: z.string().trim().min(1, 'Category is required'),
  schedule: z.string().trim().max(160, 'Schedule is too long'),
  targetAudience: z.string().trim().max(300, 'Target audience is too long'),
  learningObjectives: z.string().trim().max(1500, 'Learning objectives are too long'),
  description: z
    .string()
    .trim()
    .min(1, 'Course description is required')
    .max(1500, 'Description is too long'),
});

export type AddCourseFormData = z.infer<typeof addCourseSchema>;
