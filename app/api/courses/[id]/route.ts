import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonOk, jsonError, jsonValidationError, requireAuth, requireRole } from "@/lib/api-helpers";
import { z } from "zod";

const updateCourseSchema = z.object({
  title: z.string().min(1).max(140).optional(),
  instructorName: z.string().min(1).max(80).optional(),
  description: z.string().min(1).max(1500).optional(),
  durationHours: z.coerce.number().int().min(0).optional(),
  durationMinutes: z.coerce.number().int().min(0).max(59).optional(),
  courseType: z.enum(["course", "webinar", "workshop"]).optional(),
  category: z.enum(["insurance", "finance", "policy", "leadership"]).optional(),
  schedule: z.string().optional(),
  targetAudience: z.string().optional(),
  learningObjectives: z.string().optional(),
  published: z.boolean().optional(),
});

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const course = await db.course.findUnique({
    where: { id },
    include: { modules: { orderBy: { sortOrder: "asc" } }, materials: true },
  });

  if (!course) return jsonError("Course not found", 404);
  return jsonOk(course);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const body = await request.json();
  const parsed = updateCourseSchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const existing = await db.course.findUnique({ where: { id } });
  if (!existing) return jsonError("Course not found", 404);

  const updateData: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.durationHours !== undefined || parsed.data.durationMinutes !== undefined) {
    const hours = parsed.data.durationHours ?? existing.durationHours;
    const minutes = parsed.data.durationMinutes ?? existing.durationMinutes;
    updateData.durationLabel = `${hours}h ${minutes}m`;
  }

  const course = await db.course.update({ where: { id }, data: updateData });
  return jsonOk(course);
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const existing = await db.course.findUnique({ where: { id } });
  if (!existing) return jsonError("Course not found", 404);

  await db.course.delete({ where: { id } });
  return jsonOk({ deleted: true });
}
