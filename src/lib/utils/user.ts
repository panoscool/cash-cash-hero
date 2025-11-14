import type { FullUser } from "@/lib/types/user";
import type { IUser } from "@/server/models/user";

export const mapUserForResponse = (user: IUser): FullUser => ({
  id: user._id,
  name: user.name,
  email: user.email,
  picture: user.picture,
  role: user.role,
  needs_pwd: !!user.password,
  created_at: user.created_at.toISOString(),
});

export function hasAccess(userId: string, entityUserIds: string[]) {
  return entityUserIds.includes(userId);
}

export function isAdmin(user: FullUser) {
  return user.role === "admin";
}
