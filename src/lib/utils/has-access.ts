import { Types } from "mongoose";

export function hasAccess(userId: string, entityUserId: string | Types.ObjectId) {
  return userId === entityUserId;
}
