import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { parsePagination } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const [courses, total] = await Promise.all([
    db.course.findMany({
      where: { published: true },
      include: { modules: { orderBy: { sortOrder: "asc" } }, materials: true },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    db.course.count({ where: { published: true } }),
  ]);

  return NextResponse.json({ data: courses, total });
}
