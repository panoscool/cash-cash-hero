"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { GroupMemberSchemaType, GroupSchema, GroupSchemaType } from "@/lib/schema/group";
import * as GroupServices from "@/server/services/group";
import { revalidatePath } from "next/cache";

export async function createGroupAction(values: GroupSchemaType) {
  try {
    const validatedFields = GroupSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await GroupServices.createGroup(user.id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Group created successfully" };
  } catch (error) {
    throw error;
  }
}

export async function updateGroupAction(id: string, values: GroupSchemaType) {
  try {
    const validatedFields = GroupSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    const group = await GroupServices.getGroup(id);

    if (!group) {
      return { error: "Group not found" };
    }

    if (group.user_id !== user.id) {
      return { error: "You are not allowed to update this group" };
    }

    await GroupServices.updateGroup(id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Group updated successfully" };
  } catch (error) {
    throw error;
  }
}

export async function deleteGroupAction(id: string) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    const group = await GroupServices.getGroup(id);

    if (!group) {
      return { error: "Group not found" };
    }

    if (group.user_id !== user.id) {
      return { error: "You are not allowed to delete this group" };
    }

    await GroupServices.deleteGroup(id);

    revalidatePath("/settings");

    return { success: "Group deleted successfully" };
  } catch (error) {
    throw error;
  }
}

export async function addOrUpdateGroupMembersAction(
  groupId: string,
  members: GroupMemberSchemaType[]
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    const group = await GroupServices.getGroup(groupId);

    if (!group) {
      return { error: "Group not found" };
    }

    if (group.user_id !== user.id) {
      return { error: "You are not allowed to update this group" };
    }

    const response = await GroupServices.addOrUpdateMembers(groupId, members);

    if (response?.error) {
      return { error: response.error };
    }

    revalidatePath("/settings");

    return { success: "Members added/updated successfully" };
  } catch (error) {
    throw error;
  }
}
