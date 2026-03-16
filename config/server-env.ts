/**
 * Server-only environment variables.
 * Never import this file from client components — it will throw.
 * DATABASE_URL is consumed directly by Prisma via prisma/schema.prisma.
 * JWT_SECRET is consumed by lib/auth.ts.
 */

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required server environment variable: ${key}`);
  }
  return value;
}

export const serverEnv = {
  DATABASE_URL: requireEnv("DATABASE_URL"),
  JWT_SECRET: requireEnv("JWT_SECRET"),
  NODE_ENV: process.env.NODE_ENV ?? "development",
} as const;
