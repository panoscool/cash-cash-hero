import UserModel from "@/server/models/user";
import { UserSchemaType } from "@/lib/schema/user";
import { TPreferences } from "@/lib/types/user";

export async function create(user: { name: string; email: string; password: string }) {
  return await UserModel.create(user);
}

export async function updateById(
  id: string,
  user: UserSchemaType & { emailVerified?: Date; isOAuth?: boolean; twoFactorId?: string | null }
) {
  return await UserModel.updateOne({ _id: { $eq: id } }, user);
}

export async function getById(id: string) {
  return await UserModel.findById(id);
}

export async function getByEmail(email: string) {
  return await UserModel.findOne({ email: { $eq: email } });
}

export async function getAllByIds(userIds: string[]) {
  return await UserModel.find({ _id: { $in: userIds } });
}

export async function getAllByEmails(emails: string[]) {
  return await UserModel.find({ email: { $in: emails } });
}

export async function updatePreferences(id: string, preferences: TPreferences) {
  return await UserModel.updateOne({ _id: { $eq: id } }, { preferences });
}
