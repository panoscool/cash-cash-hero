import "server-only";

import * as Repository from "../repository/user";
import { mapUserForResponse } from "@/lib/utils/mappers/user";
import { UserSchemaType } from "@/lib/schema/user";
import { TPreferences } from "@/lib/types/user";
import { RegisterSchemaType } from "@/lib/schema/auth";
import dbConnect from "@/config/db-connect";

export async function getUsersByIds(userIds: string[]) {
  await dbConnect();
  const data = await Repository.getAllByIds(userIds);

  return data.map(mapUserForResponse);
}

export async function getUserById(id: string) {
  await dbConnect();
  return await Repository.getById(id);
}

export async function getUserByEmail(email: string) {
  await dbConnect();
  return await Repository.getByEmail(email);
}

export async function getUsersByEmail(emails: string[]) {
  await dbConnect();
  const data = await Repository.getAllByEmails(emails);

  return data.map(mapUserForResponse);
}

export async function createUser(values: RegisterSchemaType) {
  await dbConnect();
  return await Repository.create(values);
}

export async function updateUser(id: string, values: UserSchemaType) {
  await dbConnect();
  await Repository.updateById(id, values);
}

export async function updateUserPreferences(id: string, preferences: TPreferences) {
  await dbConnect();
  await Repository.updatePreferences(id, preferences);
}
