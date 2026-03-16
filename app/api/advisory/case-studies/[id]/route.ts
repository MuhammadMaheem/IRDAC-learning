import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonOk, jsonError, jsonValidationError, requireAuth, requireRole } from "@/lib/api-helpers";
import { z } from "zod";

const updateCaseStudySchema = z.object({
  title: z.string().min(1).max(140).optional(),
  description: z.string().optional(),
  sector: z.enum(["Financial", "Healthcare", "Technology", "Manufacturing"]).optional(),
  image: z.string().optional(),
});

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const caseStudy = await db.caseStudy.findUnique({ where: { id } });
  if (!caseStudy) return jsonError("Case study not found", 404);
  return jsonOk(caseStudy);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const body = await request.json();
  const parsed = updateCaseStudySchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const existing = await db.caseStudy.findUnique({ where: { id } });
  if (!existing) return jsonError("Case study not found", 404);

  const caseStudy = await db.caseStudy.update({ where: { id }, data: parsed.data });
  return jsonOk(caseStudy);
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const existing = await db.caseStudy.findUnique({ where: { id } });
  if (!existing) return jsonError("Case study not found", 404);

  await db.caseStudy.delete({ where: { id } });
  return jsonOk({ deleted: true });
}
