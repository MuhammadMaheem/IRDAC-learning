'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { saveUploadedFile } from '@/lib/file-upload';

const createCourseActionSchema = z.object({
  title: z.string().trim().min(1).max(140),
  instructorName: z.string().trim().min(1).max(80),
  description: z.string().trim().min(1).max(1500),
  durationHours: z.coerce.number().int().min(0),
  durationMinutes: z.coerce.number().int().min(0).max(59),
  courseType: z.enum(['course', 'webinar', 'workshop']),
  category: z.enum(['insurance', 'finance', 'policy', 'leadership']),
  schedule: z.string().trim().max(160).transform((value) => value || undefined),
  targetAudience: z.string().trim().max(300).transform((value) => value || undefined),
  learningObjectives: z.string().trim().max(1500).transform((value) => value || undefined),
});

type ActionResult =
  | { success: true; data: { id: string } }
  | { success: false; errors: Record<string, string[]> };

export async function createCourseAction(formData: FormData): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, errors: { form: ['You must be signed in.'] } };
  }

  if (user.role !== 'admin') {
    return { success: false, errors: { form: ['You are not allowed to create courses.'] } };
  }

  const parsed = createCourseActionSchema.safeParse({
    title: formData.get('title'),
    instructorName: formData.get('instructorName'),
    description: formData.get('description'),
    durationHours: formData.get('durationHours'),
    durationMinutes: formData.get('durationMinutes'),
    courseType: formData.get('courseType'),
    category: formData.get('category'),
    schedule: formData.get('schedule') ?? '',
    targetAudience: formData.get('targetAudience') ?? '',
    learningObjectives: formData.get('learningObjectives') ?? '',
  });

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  const thumbnail = formData.get('thumbnail');
  let image: string | undefined;

  if (thumbnail instanceof File && thumbnail.size > 0) {
    image = await saveUploadedFile(thumbnail);
  }

  const course = await db.course.create({
    data: {
      ...parsed.data,
      image,
      durationLabel: `${parsed.data.durationHours}h ${parsed.data.durationMinutes}m`,
      createdById: user.sub,
      published: true,
    },
    select: { id: true },
  });

  revalidatePath('/dashboard/research/courses');

  return { success: true, data: { id: course.id } };
}
