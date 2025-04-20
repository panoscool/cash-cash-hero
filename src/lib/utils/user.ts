import { TUser } from "@/lib/types/user";
import { IUser } from "@/server/models/user";

export const mapUserForResponse = (user: IUser): TUser => ({
  id: user._id,
  name: user.name,
  email: user.email,
  picture: user.picture,
  role: user.role,
  created_at: user.created_at.toISOString(),
});

export function hasAccess(userId: string, entityUserId: string) {
  return userId === entityUserId;
}
