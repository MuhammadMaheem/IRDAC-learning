import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, parsePagination } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const guides = await db.learningGuide.findMany({
    orderBy: { createdAt: "desc" },
    skip,
    take,
  });

  return NextResponse.json({ data: guides });
}
