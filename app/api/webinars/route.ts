import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonValidationError, requireAuth, requireRole, parsePagination } from "@/lib/api-helpers";
import { z } from "zod";

const createWebinarSchema = z.object({
  title: z.string().min(1).max(140),
  date: z.string().min(1),
  part: z.string().optional(),
  duration: z.string().min(1),
  thumbnail: z.string().optional(),
  comments: z.string().optional(),
});

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const [webinars, total] = await Promise.all([
    db.webinar.findMany({ orderBy: { createdAt: "desc" }, skip, take }),
    db.webinar.count(),
  ]);

  return NextResponse.json({ data: webinars, total, page: Math.floor(skip / take) + 1, pageSize: take });
}

export async function POST(request: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const body = await request.json();
  const parsed = createWebinarSchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const webinar = await db.webinar.create({ data: parsed.data });
  return jsonCreated(webinar, "Webinar created");
}
