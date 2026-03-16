import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonOk, jsonError, jsonValidationError, requireAuth, requireRole } from "@/lib/api-helpers";
import { z } from "zod";

const updateWebinarSchema = z.object({
  title: z.string().min(1).max(140).optional(),
  date: z.string().optional(),
  part: z.string().optional(),
  duration: z.string().optional(),
  thumbnail: z.string().optional(),
  comments: z.string().optional(),
});

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const webinar = await db.webinar.findUnique({ where: { id } });
  if (!webinar) return jsonError("Webinar not found", 404);
  return jsonOk(webinar);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const body = await request.json();
  const parsed = updateWebinarSchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const existing = await db.webinar.findUnique({ where: { id } });
  if (!existing) return jsonError("Webinar not found", 404);

  const webinar = await db.webinar.update({ where: { id }, data: parsed.data });
  return jsonOk(webinar);
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const existing = await db.webinar.findUnique({ where: { id } });
  if (!existing) return jsonError("Webinar not found", 404);

  await db.webinar.delete({ where: { id } });
  return jsonOk({ deleted: true });
}
