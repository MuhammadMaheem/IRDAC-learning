import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonOk, jsonError, jsonValidationError, requireRole } from "@/lib/api-helpers";
import { advisoryServiceSchema } from "@/features/advisory/schemas/advisory-service.schema";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const service = await db.advisoryService.findUnique({
    where: { id },
    include: { materials: true },
  });
  if (!service) return jsonError("Service not found", 404);
  return jsonOk(service);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const body = await request.json();
  const parsed = advisoryServiceSchema.partial().safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const existing = await db.advisoryService.findUnique({ where: { id } });
  if (!existing) return jsonError("Service not found", 404);

  const service = await db.advisoryService.update({ where: { id }, data: parsed.data });
  return jsonOk(service);
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const existing = await db.advisoryService.findUnique({ where: { id } });
  if (!existing) return jsonError("Service not found", 404);

  await db.advisoryService.delete({ where: { id } });
  return jsonOk({ deleted: true });
}
