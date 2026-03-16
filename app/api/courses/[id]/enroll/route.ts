import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonError, requireAuth } from "@/lib/api-helpers";

type RouteParams = { params: Promise<{ id: string }> };

export async function POST(_request: NextRequest, { params }: RouteParams) {
  const { user, error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const course = await db.course.findUnique({ where: { id } });
  if (!course) return jsonError("Course not found", 404);

  const existing = await db.enrollment.findUnique({
    where: { userId_courseId: { userId: user.sub, courseId: id } },
  });
  if (existing) return jsonError("Already enrolled", 409);

  const enrollment = await db.enrollment.create({
    data: { userId: user.sub, courseId: id },
  });

  return jsonCreated(enrollment, "Enrolled successfully");
}
