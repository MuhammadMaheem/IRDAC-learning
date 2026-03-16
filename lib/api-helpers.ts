import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, type JwtPayload } from "./auth";

// ─── JSON Response Helpers ──────────────────────────────

export function jsonOk<T>(data: T, message?: string) {
  return NextResponse.json({ data, message }, { status: 200 });
}

export function jsonCreated<T>(data: T, message?: string) {
  return NextResponse.json({ data, message }, { status: 201 });
}

export function jsonError(message: string, status: number = 400) {
  return NextResponse.json({ message }, { status });
}

export function jsonValidationError(errors: z.ZodError) {
  return NextResponse.json(
    {
      message: "Validation failed",
      errors: errors.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    },
    { status: 400 },
  );
}

// ─── Auth Helpers ────────────────────────────────────────

export async function requireAuth(): Promise<
  { user: JwtPayload; error?: never } | { user?: never; error: NextResponse }
> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: jsonError("Not authenticated", 401) };
  }
  return { user };
}

export async function requireRole(
  ...roles: string[]
): Promise<{ user: JwtPayload; error?: never } | { user?: never; error: NextResponse }> {
  const result = await requireAuth();
  if (result.error) return result;
  if (!roles.includes(result.user.role)) {
    return { error: jsonError("Forbidden", 403) };
  }
  return result;
}

// ─── Pagination ──────────────────────────────────────────

export function parsePagination(searchParams: URLSearchParams) {
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const pageSize = Math.min(100, Math.max(1, Number(searchParams.get("pageSize") ?? 10)));
  return { page, pageSize, skip: (page - 1) * pageSize, take: pageSize };
}
