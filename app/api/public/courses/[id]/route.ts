import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonOk, jsonError } from "@/lib/api-helpers";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  const course = await db.course.findFirst({
    where: { id, published: true },
    include: { modules: { orderBy: { sortOrder: "asc" } }, materials: true },
  });

  if (!course) return jsonError("Course not found", 404);
  return jsonOk(course);
}
