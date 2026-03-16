import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonOk, jsonError } from "@/lib/api-helpers";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  const paper = await db.researchPaper.findFirst({
    where: { id, published: true },
    include: { contentTypes: true, mediaFiles: true, sourceUrls: true },
  });

  if (!paper) return jsonError("Paper not found", 404);
  return jsonOk(paper);
}
