import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { applyAdvisorSchema } from "@/features/advisory/schemas/apply-advisor.schema";
import { jsonCreated, jsonValidationError } from "@/lib/api-helpers";

export async function POST(request: Request) {
  const body = await request.json();
  const payload = body.form ?? body;

  const parsed = applyAdvisorSchema.safeParse(payload);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const user = await getCurrentUser();

  const application = await db.advisorApplication.create({
    data: {
      ...parsed.data,
      linkedInUrl: parsed.data.linkedInUrl || null,
      websiteUrl: parsed.data.websiteUrl || null,
      attachmentName: body.attachmentName ?? null,
      userId: user?.sub ?? null,
    },
  });

  return jsonCreated({ id: application.id }, "Application received.");
}
