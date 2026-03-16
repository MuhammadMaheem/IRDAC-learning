import { z } from "zod";

export const userSchema = z.object({
  id:        z.string().uuid(),
  name:      z.string().min(1),
  email:     z.string().email(),
  role:      z.enum(["admin", "member", "viewer"]).default("member"),
  createdAt: z.string().datetime(),
});

export const createUserSchema = z.object({
  name:     z.string().min(1, "Name is required"),
  email:    z.string().email("Invalid e-mail"),
  role:     z.enum(["admin", "member", "viewer"]).default("member"),
  password: z.string().min(8, "Minimum 8 characters"),
});
