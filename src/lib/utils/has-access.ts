import { Types } from "mongoose";
import { toString } from "./object-transform";

export function hasAccess(userId: string, entityUserId: string | Types.ObjectId) {
  return userId === toString(entityUserId);
}
