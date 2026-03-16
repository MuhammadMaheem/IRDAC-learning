import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonError, jsonValidationError, requireAuth, requireRole, parsePagination } from "@/lib/api-helpers";
import { z } from "zod";
import { saveUploadedFile } from "@/lib/file-upload";

const createPaperSchema = z.object({
  title: z.string().min(1).max(140),
  summary: z.string().min(1).max(4000).optional(),
  description: z.string().min(1),
  date: z.string().min(1),
  policyInsight: z.string().optional(),
  comments: z.string().optional(),
  published: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const [papers, total] = await Promise.all([
    db.researchPaper.findMany({
      include: { contentTypes: true, mediaFiles: true, sourceUrls: true },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    db.researchPaper.count(),
  ]);

  return NextResponse.json({ data: papers, total, page: Math.floor(skip / take) + 1, pageSize: take });
}

export async function POST(request: NextRequest) {
  const { user, error } = await requireRole("admin");
  if (error) return error;

  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();

    const title = formData.get("title") as string;
    const summary = formData.get("summary") as string;
    const description = (formData.get("description") as string) || summary || "";
    const date = (formData.get("date") as string) || new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    const policyInsight = formData.get("policyInsight") as string | null;
    const comments = formData.get("comments") as string | null;
    const publishedStr = formData.get("published") as string | null;
    const published = publishedStr !== "false";

    const pdfFile = formData.get("pdf") as File | null;
    let pdfUrl: string | undefined;
    if (pdfFile && pdfFile.size > 0) {
      pdfUrl = await saveUploadedFile(pdfFile);
    }

    const mediaFiles: { fileName: string; fileUrl: string; mimeType: string; fileSizeBytes: number }[] = [];
    const mediaEntries = formData.getAll("mediaFiles");
    for (const entry of mediaEntries) {
      if (entry instanceof File && entry.size > 0) {
        const fileUrl = await saveUploadedFile(entry);
        mediaFiles.push({ fileName: entry.name, fileUrl, mimeType: entry.type, fileSizeBytes: entry.size });
      }
    }

    if (!pdfUrl && mediaFiles.length > 0 && mediaFiles[0].mimeType === "application/pdf") {
      pdfUrl = mediaFiles[0].fileUrl;
    }

    const contentTypesRaw = formData.getAll("contentTypes") as string[];
    const contentTypeMap: Record<string, string> = {
      "policy-insight": "policy_insight",
      "research-paper": "research_paper",
      brief: "brief",
      policy_insight: "policy_insight",
      research_paper: "research_paper",
    };
    const validContentTypes = contentTypesRaw
      .map((t) => contentTypeMap[t])
      .filter(Boolean) as ("policy_insight" | "research_paper" | "brief")[];

    const sourceUrlsRaw = formData.getAll("sourceUrls") as string[];
    const sourceUrls = sourceUrlsRaw.filter((u) => u.trim().length > 0);

    if (!title) return jsonError("Title is required");

    const paper = await db.researchPaper.create({
      data: {
        title, summary, description, date, policyInsight, comments, published, pdfUrl,
        authorId: user.sub,
        contentTypes: { create: validContentTypes.map((ct) => ({ contentType: ct })) },
        mediaFiles: { create: mediaFiles },
        sourceUrls: { create: sourceUrls.map((url) => ({ url })) },
      },
      include: { contentTypes: true, mediaFiles: true, sourceUrls: true },
    });

    return jsonCreated(paper, "Research paper created");
  }

  const body = await request.json();
  const parsed = createPaperSchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const paper = await db.researchPaper.create({
    data: { ...parsed.data, published: parsed.data.published ?? true, authorId: user.sub },
    include: { contentTypes: true, mediaFiles: true, sourceUrls: true },
  });

  return jsonCreated(paper, "Research paper created");
}
