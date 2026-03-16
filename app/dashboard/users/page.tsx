import { Suspense } from "react";
import type { Metadata } from "next";
import { UserListSkeleton } from "@/features/users/components";
import { UserListClient } from "./user-list-client";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Users</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage team members and their roles.</p>
      </div>
      <Suspense fallback={<UserListSkeleton count={6} />}>
        <UserListClient />
      </Suspense>
    </div>
  );
}
