"use server";

import { requireUser } from "@/lib/data/require-user";
import {
  type GroupMemberSchemaType,
  GroupSchema,
  type GroupSchemaType,
} from "@/lib/schema/group";
import type { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as GroupServices from "@/server/services/group";

export async function createGroupAction(
  values: GroupSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = GroupSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    await GroupServices.createGroup(user.id, data);

    return { status: "SUCCESS", message: "Group created successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateGroupAction(
  id: string,
  values: GroupSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = GroupSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    await GroupServices.updateGroup(user.id, id, data);

    return { status: "SUCCESS", message: "Group updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteGroupAction(
  id: string,
): Promise<ServerActionResponse> {
  if (!id) {
    return { status: "ERROR", message: "Category ID is required" };
  }

  try {
    const user = await requireUser();
    await GroupServices.deleteGroup(user.id, id);

    return { status: "SUCCESS", message: "Group deleted successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function addOrUpdateGroupMembersAction(
  groupId: string,
  members: GroupMemberSchemaType[],
): Promise<ServerActionResponse> {
  if (!groupId) {
    return { status: "ERROR", message: "Group ID is required" };
  }

  try {
    const user = await requireUser();
    await GroupServices.addOrUpdateMembers(user.id, groupId, members);

    return { status: "SUCCESS", message: "Members added/updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
