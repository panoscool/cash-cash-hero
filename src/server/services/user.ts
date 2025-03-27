import "server-only";

import * as Repository from "../repository/user";
import { mapUserForResponse } from "@/lib/utils/mappers";
import { UserSchemaType } from "@/lib/schema/user";
import { TPreferences } from "@/lib/types/user";

type CreateUser = { name: string; email: string; password: string };

export async function getUsersByIds(userIds: string[]) {
  try {
    const data = await Repository.getAllByIds(userIds);

    return data.map(mapUserForResponse);
  } catch (error) {
    console.error("getUsers", error);
  }
}

export async function getUserById(id: string) {
  try {
    return await Repository.getById(id);
  } catch (error) {
    console.error("getUser", error);
  }
}

export async function getUserByEmail(email: string) {
  try {
    return await Repository.getByEmail(email);
  } catch (error) {
    console.error("getUserByEmail", error);
  }
}

export async function getUsersByEmail(emails: string[]) {
  try {
    const data = await Repository.getAllByEmails(emails);

    return data.map(mapUserForResponse);
  } catch (error) {
    console.error("getUsersByEmail", error);
  }
}

export async function createUser(values: CreateUser) {
  try {
    return await Repository.create(values);
  } catch (error) {
    console.error("createUser", error);
  }
}

export async function updateUser(
  id: string,
  values: UserSchemaType & { emailVerified?: Date; isOAuth?: boolean; twoFactorId?: string | null }
) {
  try {
    await Repository.updateById(id, values);
  } catch (error) {
    console.error("updateUser", error);
  }
}

export async function updateUserPreferences(id: string, preferences: TPreferences) {
  try {
    await Repository.updatePreferences(id, preferences);
  } catch (error) {
    console.error("updateUserPreferences", error);
  }
}
