import "server-only";

import * as Repository from "../repository/user";
import { mapUserForResponse } from "@/lib/utils/mappers/user";
import { UserSchemaType } from "@/lib/schema/user";
import { TPreferences } from "@/lib/types/user";
import { ParsedUser, RegisterSchemaType } from "@/lib/schema/auth";
import { Types } from "mongoose";

export async function getUsersByIds(userIds: string[]) {
  const data = await Repository.getAllByIds(userIds);

  return data.map(mapUserForResponse);
}

export async function getUserById(id: string) {
  return await Repository.getById(id);
}

export async function getUserByEmail(email: string) {
  return await Repository.getByEmail(email);
}

export async function getUsersByEmail(emails: string[]) {
  const data = await Repository.getAllByEmails(emails);

  return data.map(mapUserForResponse);
}

export async function createUser(values: Partial<ParsedUser> | RegisterSchemaType) {
  return await Repository.create(values);
}

export async function updateUser(id: string, values: UserSchemaType) {
  await Repository.updateById(id, values);
}

export async function updateUserPreferences(id: string, preferences: TPreferences) {
  await Repository.updatePreferences(id, preferences);
}

export async function getMinimalUserByEmail(email: string) {
  return await Repository.getMinimalUserByEmail(email);
}

export async function deleteUserById(id: Types.ObjectId | string) {
  return await Repository.deleteById(id);
}
