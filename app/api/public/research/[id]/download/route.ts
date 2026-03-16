import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { readFile } from "fs/promises";
import path from "path";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  const paper = await db.researchPaper.findFirst({
    where: { id, published: true },
    select: { title: true, pdfUrl: true },
  });

  if (!paper || !paper.pdfUrl) {
    return NextResponse.json({ message: "PDF not found" }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), "public", paper.pdfUrl);

  try {
    const buffer = await readFile(filePath);
    const fileName = `${paper.title.replace(/[^a-zA-Z0-9 ]/g, "")}.pdf`;

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": String(buffer.length),
      },
    });
  } catch {
    return NextResponse.json({ message: "File not found on disk" }, { status: 404 });
  }
}
