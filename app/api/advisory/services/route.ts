import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonValidationError, requireAuth, requireRole, parsePagination } from "@/lib/api-helpers";
import { advisoryServiceSchema } from "@/features/advisory/schemas/advisory-service.schema";

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const [services, total] = await Promise.all([
    db.advisoryService.findMany({
      include: { materials: true },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    db.advisoryService.count(),
  ]);

  return NextResponse.json({ data: services, total });
}

export async function POST(request: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const body = await request.json();
  const parsed = advisoryServiceSchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const service = await db.advisoryService.create({ data: parsed.data });
  return jsonCreated(service, "Advisory service created");
}
