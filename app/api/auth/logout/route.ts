import { clearSessionCookie } from "@/lib/auth";
import { jsonOk } from "@/lib/api-helpers";

export async function POST() {
  await clearSessionCookie();
  return jsonOk(null, "Logged out successfully");
}
