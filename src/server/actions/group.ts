"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { GroupMemberSchemaType, GroupSchema, GroupSchemaType } from "@/lib/schema/group";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as GroupServices from "@/server/services/group";
import { revalidatePath } from "next/cache";

export async function createGroupAction(values: GroupSchemaType) {
  const { success, data } = GroupSchema.safeParse(values);

  if (!success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await GroupServices.createGroup(user.id, data);

    revalidatePath("/settings");

    return { success: "Group created successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateGroupAction(id: string, values: GroupSchemaType) {
  const { success, data } = GroupSchema.safeParse(values);

  if (!success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await GroupServices.updateGroup(user.id, id, data);

    revalidatePath("/settings");

    return { success: "Group updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function deleteGroupAction(id: string) {
  if (!id) {
    return { error: "Category ID is required" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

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
  if (!groupId) {
    return { error: "Group ID is required" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await GroupServices.addOrUpdateMembers(user.id, groupId, members);

    revalidatePath("/settings");

    return { success: "Members added/updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
