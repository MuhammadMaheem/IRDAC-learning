import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, signToken, setSessionCookie } from "@/lib/auth";
import { jsonError, jsonCreated, jsonValidationError } from "@/lib/api-helpers";
import { registerSchema } from "@/features/auth/schemas/auth.schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body");
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return jsonValidationError(parsed.error);
  }

  const { email, name, password } = parsed.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return jsonError("An account with this email already exists", 409);
  }

  const passwordHash = await hashPassword(password);
  const user = await db.user.create({
    data: { name, email, passwordHash, role: "member" },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  const token = await signToken({ sub: user.id, email: user.email, role: user.role });
  await setSessionCookie(token);

  return jsonCreated(
    { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt.toISOString() },
    "Account created successfully",
  );
}
