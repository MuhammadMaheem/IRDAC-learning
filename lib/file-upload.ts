import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

/**
 * Save a file from a FormData File object to public/uploads/.
 * Returns the public URL path (e.g. "/uploads/abc123.png").
 */
export async function saveUploadedFile(file: File): Promise<string> {
  await mkdir(UPLOAD_DIR, { recursive: true });

  const ext = path.extname(file.name) || ".bin";
  const uniqueName = `${crypto.randomUUID()}${ext}`;
  const filePath = path.join(UPLOAD_DIR, uniqueName);

  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(filePath, buffer);

  return `/uploads/${uniqueName}`;
}

/**
 * Save multiple files and return an array of public URL paths.
 */
export async function saveUploadedFiles(files: File[]): Promise<string[]> {
  return Promise.all(files.map(saveUploadedFile));
}
