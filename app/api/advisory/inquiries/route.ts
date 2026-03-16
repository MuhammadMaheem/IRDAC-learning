import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonCreated, jsonValidationError, requireRole, parsePagination } from "@/lib/api-helpers";
import { advisoryInquirySchema } from "@/features/advisory/schemas/advisory-inquiry.schema";

export async function GET(request: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) return error;

  const { skip, take } = parsePagination(request.nextUrl.searchParams);

  const [inquiries, total] = await Promise.all([
    db.advisoryInquiry.findMany({
      include: { service: { select: { id: true, title: true } } },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    db.advisoryInquiry.count(),
  ]);

  return NextResponse.json({ data: inquiries, total });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = advisoryInquirySchema.safeParse(body);
  if (!parsed.success) return jsonValidationError(parsed.error);

  const inquiry = await db.advisoryInquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      message: parsed.data.message,
      advisoryServiceId: parsed.data.advisoryServiceId,
    },
  });

  return jsonCreated(inquiry, "Inquiry submitted successfully");
}
