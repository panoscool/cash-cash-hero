"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { GroupMemberSchemaType, GroupSchema, GroupSchemaType } from "@/lib/schema/group";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as GroupServices from "@/server/services/group";
import { revalidatePath } from "next/cache";

export async function createGroupAction(values: GroupSchemaType) {
  const validatedFields = GroupSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError();
  }

  try {
    await GroupServices.createGroup(user.id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Group created successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateGroupAction(id: string, values: GroupSchemaType) {
  const validatedFields = GroupSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError();
  }

  try {
    await GroupServices.updateGroup(user.id, id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Group updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function deleteGroupAction(id: string) {
  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError();
  }

  try {
    await GroupServices.deleteGroup(user.id, id);

    revalidatePath("/settings");

    return { success: "Group deleted successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function addOrUpdateGroupMembersAction(
  groupId: string,
  members: GroupMemberSchemaType[]
) {
  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError();
  }

  try {
    await GroupServices.addOrUpdateMembers(user.id, groupId, members);

    revalidatePath("/settings");

    return { success: "Members added/updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
