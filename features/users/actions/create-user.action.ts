"use server";

import { revalidatePath } from "next/cache";
import { createUserSchema } from "@/features/users/schemas/user.schema";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

export async function createUserAction(formData: FormData) {
  const rawInput = {
    name:     formData.get("name"),
    email:    formData.get("email"),
    role:     formData.get("role"),
    password: formData.get("password"),
  };

  const parsed = createUserSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  const existing = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) {
    return { success: false, errors: { email: ["Email already exists"] } };
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      role: parsed.data.role,
      passwordHash,
    },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  revalidatePath("/dashboard/users");
  return { success: true, data: { ...user, createdAt: user.createdAt.toISOString() } };
}
