import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonValidationError, requireAuth, requireRole, parsePagination } from "@/lib/api-helpers";
import { z } from "zod";
import { saveUploadedFile } from "@/lib/file-upload";

const createCourseSchema = z.object({
  title: z.string().min(1).max(140),
  instructorName: z.string().min(1).max(80),
  description: z.string().min(1).max(1500),
  durationHours: z.coerce.number().int().min(0),
  durationMinutes: z.coerce.number().int().min(0).max(59),
  courseType: z.enum(["course", "webinar", "workshop"]),
  category: z.enum(["insurance", "finance", "policy", "leadership"]),
  schedule: z.string().optional(),
  targetAudience: z.string().optional(),
  learningObjectives: z.string().optional(),
  published: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);
  const typeFilter = request.nextUrl.searchParams.get("type");
  const categoryFilter = request.nextUrl.searchParams.get("category");

  const where: Record<string, unknown> = {};
  if (typeFilter) where.courseType = typeFilter;
  if (categoryFilter) where.category = categoryFilter;

  const [courses, total] = await Promise.all([
    db.course.findMany({
      where,
      include: { modules: { orderBy: { sortOrder: "asc" } }, materials: true },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    db.course.count({ where }),
  ]);

  return NextResponse.json({ data: courses, total, page: Math.floor(skip / take) + 1, pageSize: take });
}

export async function POST(request: NextRequest) {
  const { user, error } = await requireRole("admin");
  if (error) return error;

  const contentType = request.headers.get("content-type") ?? "";
  let data: Record<string, unknown>;

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const thumbnail = formData.get("thumbnail") as File | null;
    let imageUrl: string | undefined;
    if (thumbnail && thumbnail.size > 0) {
      imageUrl = await saveUploadedFile(thumbnail);
    }
    data = {
      title: formData.get("title"),
      instructorName: formData.get("instructorName"),
      description: formData.get("description"),
      durationHours: Number(formData.get("durationHours") ?? 0),
      durationMinutes: Number(formData.get("durationMinutes") ?? 0),
      courseType: formData.get("courseType"),
      category: formData.get("category"),
      schedule: formData.get("schedule") || undefined,
      targetAudience: formData.get("targetAudience") || undefined,
      learningObjectives: formData.get("learningObjectives") || undefined,
      published: formData.get("published") === "true",
    };
    if (imageUrl) data.image = imageUrl;
  } else {
    data = await request.json();
  }

  const parsed = createCourseSchema.safeParse(data);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const course = await db.course.create({
    data: {
      ...parsed.data,
      durationLabel: `${parsed.data.durationHours}h ${parsed.data.durationMinutes}m`,
      image: data.image as string | undefined,
      createdById: user.sub,
    },
  });

  return jsonCreated(course, "Course created");
}
