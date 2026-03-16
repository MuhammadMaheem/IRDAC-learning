import { z } from "zod";
import { userSchema, createUserSchema } from "./schemas/user.schema";

export type User = z.infer<typeof userSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
