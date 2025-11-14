import "server-only";

import type { ParsedUser, RegisterSchemaType } from "@/lib/schema/auth";
import type { PasswordSchemaType, UserSchemaType } from "@/lib/schema/user";
import { mapUserForResponse } from "@/lib/utils/user";
import * as Repository from "../repository/user";
import * as CategoryService from "./category";
import * as GroupService from "./group";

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

export async function createUser(
  values: Partial<ParsedUser> | RegisterSchemaType,
) {
  return await Repository.create(values);
}

export async function updateUser(
  id: string,
  values: UserSchemaType | Partial<PasswordSchemaType>,
) {
  await Repository.updateById(id, values);
}

export async function getMinimalUserByEmail(email: string) {
  return await Repository.getMinimalUserByEmail(email);
}

export async function completeUserSetupIfMissing(
  userId: string,
): Promise<void> {
  const user = await Repository.getById(userId);
  if (!user || user.setup_complete) return;

  try {
    await GroupService.createDefaultGroup(userId);
    await CategoryService.createDefaultCategories(userId);

    await Repository.completeUserSetup(userId);
  } catch (error) {
    // Don't block auth – just log it
    console.warn("Non-critical post-setup step failed", { userId, error });
  }
}

export async function deleteUserById(id: string) {
  await Repository.deleteById(id);
}

export async function deleteUser(id: string) {
  await Repository.deleteUserById(id);
}
