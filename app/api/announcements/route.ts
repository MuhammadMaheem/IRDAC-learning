import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonValidationError, requireAuth, requireRole, parsePagination } from "@/lib/api-helpers";
import { z } from "zod";

const createAnnouncementSchema = z.object({
  type: z.string().min(1),
  content: z.string().min(1),
});

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const announcements = await db.announcement.findMany({
    orderBy: { createdAt: "desc" },
    skip,
    take,
  });

  return NextResponse.json({ data: announcements });
}

export async function POST(request: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const body = await request.json();
  const parsed = createAnnouncementSchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const announcement = await db.announcement.create({ data: parsed.data });
  return jsonCreated(announcement, "Announcement created");
}
