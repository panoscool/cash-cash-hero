import UserModel from "@/server/models/user";
import { UserSchemaType } from "@/lib/schema/user";
import { TPreferences } from "@/lib/types/user";
import { ParsedUser } from "@/lib/schema/auth";
import dbConnect from "@/config/db-connect";

export async function create(
  user: Partial<ParsedUser> | { name: string; email: string; password: string }
) {
  await dbConnect();
  return await UserModel.create(user);
}

export async function updateById(id: string, user: UserSchemaType) {
  await dbConnect();
  return await UserModel.updateOne({ _id: { $eq: id } }, user);
}

export async function getById(id: string) {
  await dbConnect();
  return await UserModel.findOne({ _id: { $eq: id } });
}

export async function getByEmail(email: string) {
  await dbConnect();
  return await UserModel.findOne({ email: { $eq: email } });
}

export async function getAllByIds(userIds: string[]) {
  await dbConnect();
  return await UserModel.find({ _id: { $in: userIds } });
}

export async function getAllByEmails(emails: string[]) {
  await dbConnect();
  return await UserModel.find({ email: { $in: emails } });
}

export async function updatePreferences(id: string, preferences: TPreferences) {
  await dbConnect();
  return await UserModel.updateOne({ _id: { $eq: id } }, { preferences });
}
