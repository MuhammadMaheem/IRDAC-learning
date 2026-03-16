import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireRole, parsePagination, jsonError } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const users = await db.user.findMany({
    select: { id: true, name: true, email: true, role: true, createdAt: true },
    orderBy: { createdAt: "desc" },
    skip,
    take,
  });

  return NextResponse.json(users);
}
