import { env } from "@/config/env";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";

export const appConfig = {
  appName: APP_NAME,
  appDescription: APP_DESCRIPTION,
  appUrl: env.NEXT_PUBLIC_APP_URL,
  apiBaseUrl: env.NEXT_PUBLIC_API_BASE_URL,
} as const;
