import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonValidationError, requireAuth, requireRole, parsePagination } from "@/lib/api-helpers";
import { z } from "zod";

const createCaseStudySchema = z.object({
  title: z.string().min(1).max(140),
  description: z.string().min(1),
  sector: z.enum(["Financial", "Healthcare", "Technology", "Manufacturing"]),
  image: z.string().min(1),
});

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);
  const sectorFilter = request.nextUrl.searchParams.get("sector");

  const where: Record<string, unknown> = {};
  if (sectorFilter) where.sector = sectorFilter;

  const [caseStudies, total] = await Promise.all([
    db.caseStudy.findMany({ where, orderBy: { createdAt: "desc" }, skip, take }),
    db.caseStudy.count({ where }),
  ]);

  return NextResponse.json({ data: caseStudies, total });
}

export async function POST(request: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const body = await request.json();
  const parsed = createCaseStudySchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const caseStudy = await db.caseStudy.create({ data: parsed.data });
  return jsonCreated(caseStudy, "Case study created");
}
