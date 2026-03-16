import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { parsePagination } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const [papers, total] = await Promise.all([
    db.researchPaper.findMany({
      where: { published: true },
      include: { contentTypes: true },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    db.researchPaper.count({ where: { published: true } }),
  ]);

  return NextResponse.json({ data: papers, total });
}
