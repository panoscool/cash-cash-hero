import "server-only";

import * as Repository from "../repository/group";
import { mapGroupForResponse, mapUserDetailsToGroup } from "@/lib/utils/mappers";
import { GroupMemberSchemaType, GroupSchemaType } from "@/lib/schema/group";
import { getUsersByIds, getUsersByEmail } from "./user";
import { validateTotalPercentage } from "@/lib/utils/validate-percentage";
import { EGroupType, TGroup, TGroupExtended } from "@/lib/types/group";

export async function getGroups(userId: string | undefined) {
  if (!userId) return [];

  try {
    const data = await Repository.getAll(userId);

    return data.map(mapGroupForResponse);
  } catch (error) {
    console.error("getGroups", error);
    throw error;
  }
}

// Overloads
export async function getGroup(groupId: string, mode: "extended"): Promise<TGroupExtended | null>;
export async function getGroup(groupId: string, mode: "basic"): Promise<TGroup | null>;
export async function getGroup(
  groupId: string,
  mode: "extended" | "basic"
): Promise<TGroup | TGroupExtended | null> {
  try {
    const data = await Repository.getById(groupId);

    if (!data) return null;

    if (mode === "extended" && data.members) {
      const users = await getUsersByIds(data.members.map((member) => member.user_id));

      if (!users) return null;

      return mapUserDetailsToGroup(mapGroupForResponse(data), users);
    }

    return mapGroupForResponse(data);
  } catch (error) {
    console.error("getGroup", error);
    throw error;
  }
}

export async function createGroup(userId: string, values: GroupSchemaType) {
  try {
    const isShared = values.type === EGroupType.Shared;

    const payload = {
      ...values,
      members: isShared ? [{ user_id: userId, expense_split_percentage: 100 }] : null,
      user_id: userId,
    };
    const group = await Repository.create(payload);

    return mapGroupForResponse(group);
  } catch (error) {
    console.error("createGroup", error);
    throw error;
  }
}

export async function updateGroup(id: string, values: GroupSchemaType) {
  try {
    const group = await Repository.updateById(id, values);

    if (!group) return null;

    return mapGroupForResponse(group);
  } catch (error) {
    console.error("updateGroup", error);
  }
}

export async function deleteGroup(groupId: string) {
  try {
    return await Repository.removeById(groupId);
  } catch (error) {
    console.error("deleteGroup", error);
    throw error;
  }
}

export async function addOrUpdateMembers(groupId: string, members: GroupMemberSchemaType[]) {
  try {
    const { isValid, difference } = validateTotalPercentage(members);

    if (!isValid) {
      return {
        error: `Total expense split percentage is ${
          difference > 0 ? "exceeds by" : "short by"
        } ${Math.abs(difference)}%`,
      };
    }

    const emails = members.map((member) => member.email);
    const users = await getUsersByEmail(emails);

    if (!users || users.length === 0) {
      return { error: "Users with the provided emails do not exist" };
    }

    if (users.length !== members.length) {
      const missingEmails = emails.filter((email) => !users.some((user) => user.email === email));

      return { error: `Users with the following emails do not exist: ${missingEmails.join(", ")}` };
    }

    const emailToUserIdMap = new Map(users.map((user) => [user.email, user.id]));

    const structuredMembers = members.map((member) => {
      const userId = emailToUserIdMap.get(member.email);
      return {
        user_id: userId as string,
        expense_split_percentage: member.expense_split_percentage,
      };
    });

    await Repository.addOrUpdateMembers(groupId, structuredMembers);
  } catch (error) {
    console.error("addOrUpdateMembers", error);
    throw error;
  }
}
