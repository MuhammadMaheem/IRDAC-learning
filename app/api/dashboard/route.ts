import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/api-helpers";

export async function GET() {
  const { user, error } = await requireAuth();
  if (error) return error;

  const [activities, learnings, researchItems, announcements] = await Promise.all([
    db.userActivity.findMany({
      where: { userId: user.sub },
      take: 10,
      orderBy: { createdAt: "desc" },
    }),
    db.userLearningProgress.findMany({
      where: { userId: user.sub },
    }),
    db.researchPaper.findMany({
      where: { published: true },
      take: 3,
      orderBy: { createdAt: "desc" },
      select: { id: true, title: true, policyInsight: true, date: true, summary: true },
    }),
    db.announcement.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return NextResponse.json({
    data: { activities, learnings, researchItems, announcements },
  });
}
