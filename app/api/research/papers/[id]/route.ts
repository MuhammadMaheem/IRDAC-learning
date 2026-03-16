import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonOk, jsonError, jsonValidationError, requireAuth, requireRole } from "@/lib/api-helpers";
import { z } from "zod";

const updatePaperSchema = z.object({
  title: z.string().min(1).max(140).optional(),
  summary: z.string().max(4000).optional(),
  description: z.string().optional(),
  date: z.string().optional(),
  policyInsight: z.string().optional(),
  comments: z.string().optional(),
  published: z.boolean().optional(),
});

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const paper = await db.researchPaper.findUnique({
    where: { id },
    include: { contentTypes: true, mediaFiles: true, sourceUrls: true },
  });

  if (!paper) return jsonError("Paper not found", 404);
  return jsonOk(paper);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const body = await request.json();
  const parsed = updatePaperSchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const existing = await db.researchPaper.findUnique({ where: { id } });
  if (!existing) return jsonError("Paper not found", 404);

  const paper = await db.researchPaper.update({ where: { id }, data: parsed.data });
  return jsonOk(paper);
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const existing = await db.researchPaper.findUnique({ where: { id } });
  if (!existing) return jsonError("Paper not found", 404);

  await db.researchPaper.delete({ where: { id } });
  return jsonOk({ deleted: true });
}
