"use client";

import { useUsers } from "@/features/users/queries/use-users";
import { useUserSearch } from "@/features/users/hooks/use-user-search";
import { UserCard } from "@/features/users/components";
import { SearchBar } from "@/components/composite/search-bar";
import { UserListSkeleton } from "@/features/users/components";

export function UserListClient() {
  const { data: users, isLoading, isError } = useUsers();
  const { filtered, setQuery } = useUserSearch(users);

  if (isLoading) return <UserListSkeleton count={6} />;
  if (isError)   return <p className="text-sm text-red-600">Failed to load users.</p>;

  return (
    <div className="space-y-4">
      <SearchBar placeholder="Search by name or email…" onSearch={setQuery} className="max-w-sm" />
      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground">No users match your search.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
