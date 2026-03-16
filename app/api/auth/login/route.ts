import { db } from "@/lib/db";
import { verifyPassword, signToken, setSessionCookie } from "@/lib/auth";
import { jsonError, jsonOk, jsonValidationError } from "@/lib/api-helpers";
import { loginSchema } from "@/features/auth/schemas/auth.schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body");
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return jsonValidationError(parsed.error);
  }

  const { email, password } = parsed.data;

  const user = await db.user.findUnique({ where: { email } });
  if (!user) {
    return jsonError("Invalid email or password", 401);
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return jsonError("Invalid email or password", 401);
  }

  const token = await signToken({ sub: user.id, email: user.email, role: user.role });
  await setSessionCookie(token);

  return jsonOk(
    { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt.toISOString() },
    "Logged in successfully",
  );
}
