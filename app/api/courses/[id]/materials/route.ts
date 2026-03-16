import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonError, jsonOk, requireRole } from "@/lib/api-helpers";
import { saveUploadedFile } from "@/lib/file-upload";

type RouteParams = { params: Promise<{ id: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const course = await db.course.findUnique({ where: { id } });
  if (!course) return jsonError("Course not found", 404);

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  if (!file) return jsonError("No file provided");

  const fileUrl = await saveUploadedFile(file);
  const material = await db.courseMaterial.create({
    data: { courseId: id, fileName: file.name, fileUrl, fileSizeBytes: file.size, mimeType: file.type },
  });

  return jsonCreated(material, "Material uploaded");
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { id } = await params;
  const materialId = request.nextUrl.searchParams.get("materialId");
  if (!materialId) return jsonError("materialId is required");

  const material = await db.courseMaterial.findFirst({ where: { id: materialId, courseId: id } });
  if (!material) return jsonError("Material not found", 404);

  await db.courseMaterial.delete({ where: { id: materialId } });
  return jsonOk({ deleted: true });
}
