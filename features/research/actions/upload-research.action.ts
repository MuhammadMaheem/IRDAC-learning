"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { saveUploadedFile } from "@/lib/file-upload";
import { getCurrentUser } from "@/lib/auth";

export async function uploadResearchAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) return { success: false, errors: { form: ["Not authenticated"] } };

  const title = formData.get("title") as string;
  const summary = formData.get("summary") as string;

  if (!title?.trim()) return { success: false, errors: { title: ["Title is required"] } };
  if (!summary?.trim()) return { success: false, errors: { summary: ["Summary is required"] } };

  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const contentTypesRaw = formData.getAll("contentTypes") as string[];
  const contentTypeMap: Record<string, "policy_insight" | "research_paper" | "brief"> = {
    "policy-insight": "policy_insight",
    "research-paper": "research_paper",
    brief: "brief",
  };
  const validContentTypes = contentTypesRaw
    .map((t) => contentTypeMap[t])
    .filter(Boolean) as ("policy_insight" | "research_paper" | "brief")[];

  const mediaFiles: { fileName: string; fileUrl: string; mimeType: string; fileSizeBytes: number }[] = [];
  const mediaEntries = formData.getAll("mediaFiles");
  for (const entry of mediaEntries) {
    if (entry instanceof File && entry.size > 0) {
      const fileUrl = await saveUploadedFile(entry);
      mediaFiles.push({ fileName: entry.name, fileUrl, mimeType: entry.type, fileSizeBytes: entry.size });
    }
  }

  const sourceUrlsRaw = formData.getAll("sourceUrls") as string[];
  const sourceUrls = sourceUrlsRaw.filter((u) => u.trim().length > 0);

  let pdfUrl: string | undefined;
  if (mediaFiles.length > 0 && mediaFiles[0].mimeType === "application/pdf") {
    pdfUrl = mediaFiles[0].fileUrl;
  }

  const paper = await db.researchPaper.create({
    data: {
      title,
      summary,
      description: summary,
      date,
      published: true,
      pdfUrl,
      authorId: user.sub,
      contentTypes: { create: validContentTypes.map((ct) => ({ contentType: ct })) },
      mediaFiles: { create: mediaFiles },
      sourceUrls: { create: sourceUrls.map((url) => ({ url })) },
    },
  });

  revalidatePath("/dashboard/research/papers");
  return { success: true, data: paper };
}
