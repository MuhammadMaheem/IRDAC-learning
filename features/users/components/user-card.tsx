import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { User } from "@/features/users/types";

const roleVariant: Record<User["role"], "default" | "secondary" | "warning"> = {
  admin:  "default",
  member: "secondary",
  viewer: "warning",
};

export function UserCard({ user }: { user: User }) {
  return (
    <Card className="group">
      <CardContent className="flex items-center gap-4 py-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary font-bold text-sm">
          {user.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <Badge variant={roleVariant[user.role]}>{user.role}</Badge>
      </CardContent>
    </Card>
  );
}
