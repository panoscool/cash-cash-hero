import "server-only";

import { GroupMemberSchemaType, GroupSchemaType } from "@/lib/schema/group";
import { badRequestError, forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { hasAccess } from "@/lib/utils/user";
import { mapGroupForResponse, mapUserDetailsToGroup } from "@/lib/utils/group";
import { validateTotalPercentage } from "@/lib/utils/calculations/validate-percentage";
import * as Repository from "../repository/group";
import * as UserService from "@/server/services/user";
import * as TransactionService from "@/server/services/transaction";
import * as SettlementService from "@/server/services/settlement";
import { getUsersByEmail, getUsersByIds } from "./user";
import { DEFAULT_GROUP } from "@/constants";

export async function getGroups(userId: string, active?: boolean) {
  const data = await Repository.getAllByUserId(userId, active);
  const userIds = data.map((group) => group.user_id);
  const membersIds = data.flatMap((group) => group.members?.map((member) => member.user_id)) || [];
  const combinedIds = [...userIds, ...membersIds].filter((id): id is string => id !== undefined);

  if (!hasAccess(userId, combinedIds)) {
    throw forbiddenError("You are not allowed to access these groups");
  }

  return data;
}

export async function getGroup(userId: string, groupId: string) {
  const data = await Repository.getById(groupId);
  const userIds = data?.members?.map((member) => member.user_id) || [];

  if (!data) {
    throw notFoundError("Group not found");
  }
  if (!hasAccess(userId, [...userIds, data.user_id])) {
    throw forbiddenError("You are not allowed to access this group");
  }

  return data;
}

export async function createGroup(userId: string, values: GroupSchemaType) {
  const isShared = values.type === "shared";

  const payload = {
    ...values,
    members: isShared ? [{ user_id: userId, expense_split_percentage: 100 }] : undefined,
    user_id: userId,
  };
  return await Repository.create(payload);
}

export async function updateGroup(userId: string, id: string, values: GroupSchemaType) {
  const foundGroup = await Repository.getById(id);
  if (!foundGroup) {
    throw notFoundError("Group not found");
  }
  if (!hasAccess(userId, [foundGroup.user_id])) {
    throw forbiddenError("You are not allowed to update this group");
  }

  const existingMembers = foundGroup.members ?? [];
  const isUserInMembers = existingMembers.some((member) => member.user_id === userId);
  const isBecomingShared = foundGroup.type !== "shared" && values.type === "shared";

  let members = existingMembers;

  if (isBecomingShared && !isUserInMembers) {
    const currentTotalPercentage = existingMembers.reduce(
      (sum, m) => sum + m.expense_split_percentage,
      0
    );

    const newUserSplit = currentTotalPercentage === 0 ? 100 : 0;

    members = [...existingMembers, { user_id: userId, expense_split_percentage: newUserSplit }];
  }

  const payload = {
    ...values,
    members,
  };

  return await Repository.updateById(id, payload);
}

export async function deleteGroup(userId: string, groupId: string) {
  const group = await Repository.getById(groupId);

  if (!group) {
    throw notFoundError("Group not found");
  }
  if (!hasAccess(userId, [group.user_id])) {
    throw forbiddenError("You are not allowed to delete this group");
  }

  await TransactionService.deleteTransactions(userId, groupId);
  await SettlementService.deleteSettlements(groupId);
  return await Repository.deleteById(groupId);
}

export async function addOrUpdateMembers(
  userId: string,
  groupId: string,
  members: GroupMemberSchemaType[]
) {
  const user = await UserService.getUserById(userId);
  const group = await Repository.getById(groupId);

  if (!group) {
    throw notFoundError("Group not found");
  }
  if (!hasAccess(userId, [group.user_id])) {
    throw forbiddenError("You are not allowed to update this group");
  }

  const { isValid, difference } = validateTotalPercentage(members);

  if (!isValid) {
    throw badRequestError(
      `Total expense split percentage is ${
        difference > 0 ? "exceeds by" : "short by"
      } ${Math.abs(difference)}%`
    );
  }

  const emails = members.map((member) => member.email);
  const users = await getUsersByEmail(emails);

  if (!users || users.length === 0) {
    throw notFoundError("Users not found");
  }

  if (users.length !== members.length) {
    const missingEmails = emails.filter((email) => !users.some((user) => user.email === email));
    if (missingEmails.length > 0) {
      throw notFoundError(`Users with the following emails not found: ${missingEmails.join(", ")}`);
    } else {
      throw badRequestError(`User ${user?.email} is already a member of this group`);
    }
  }

  const emailToUserIdMap = new Map(users.map((user) => [user.email, user.id]));

  const structuredMembers = members.map((member) => {
    const userId = emailToUserIdMap.get(member.email);
    return {
      user_id: userId as string,
      expense_split_percentage: Number(member.expense_split_percentage),
    };
  });

  return await Repository.addOrUpdateMembers(groupId, structuredMembers);
}

export async function getGroupExtended(userId: string, groupId: string) {
  const data = await Repository.getById(groupId);
  const userIds = data?.members?.map((member) => member.user_id) || [];

  if (!data) {
    throw notFoundError("Group or members not found");
  }
  if (!hasAccess(userId, [...userIds, data.user_id])) {
    throw forbiddenError("You are not allowed to access this group");
  }

  if (data?.members) {
    const users = await getUsersByIds(data.members.map((member) => member.user_id));
    if (!users) throw notFoundError("Users not found");
    return mapUserDetailsToGroup(mapGroupForResponse(data), users);
  }

  return mapGroupForResponse(data);
}

export async function createDefaultGroup(userId: string) {
  const existing = await Repository.getAllByUserId(userId);

  if (existing && existing.length > 0) return;

  return await Repository.createDefaultGroup({ ...DEFAULT_GROUP, user_id: userId });
}
