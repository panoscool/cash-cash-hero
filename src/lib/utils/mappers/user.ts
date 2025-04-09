import { TUser } from "@/lib/types/user";
import { IUser } from "@/server/models/user";
import { toString } from "@/lib/utils/object-transform";

export const mapUserForResponse = (user: IUser): TUser => ({
  id: toString(user._id),
  name: user.name,
  email: user.email,
  picture: user.picture,
  preferences: user.preferences,
});
