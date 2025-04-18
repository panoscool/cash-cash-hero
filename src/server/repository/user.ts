import dbConnect from "@/config/db-connect";
import { ParsedUser, RegisterSchemaType } from "@/lib/schema/auth";
import { PasswordSchemaType, UserSchemaType } from "@/lib/schema/user";
import UserModel from "@/server/models/user";

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(user: Partial<ParsedUser> | RegisterSchemaType) {
  await dbConnect();
  return await UserModel.create(user);
}

export async function updateById(id: string, user: UserSchemaType | Partial<PasswordSchemaType>) {
  await dbConnect();
  return await UserModel.updateOne(GET_BY_ID(id), { $set: user });
}

export async function getById(id: string) {
  await dbConnect();
  return await UserModel.findOne(GET_BY_ID(id));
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

export async function getMinimalUserByEmail(email: string) {
  await dbConnect();
  return await UserModel.findOne({ email: { $eq: email } }, { _id: 1, role: 1, email: 1 });
}

export async function deleteById(id: string) {
  await dbConnect();
  return await UserModel.deleteOne(GET_BY_ID(id));
}

export async function completeUserSetup(userId: string): Promise<void> {
  await dbConnect();
  await UserModel.updateOne(GET_BY_ID(userId), { setup_complete: true });
}
