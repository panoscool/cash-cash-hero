import "server-only";

import { DEFAULT_GROUP } from "@/constants";
import type {
  GroupMemberSchemaType,
  GroupSchemaType,
} from "@/lib/schema/group";
import { validateTotalPercentage } from "@/lib/utils/calculations/validate-percentage";
import {
  badRequestError,
  forbiddenError,
  notFoundError,
} from "@/lib/utils/errors/type-error";
import { mapGroupForResponse, mapUserDetailsToGroup } from "@/lib/utils/group";
import { hasAccess } from "@/lib/utils/user";
import * as SettlementService from "@/server/services/settlement";
import * as TransactionService from "@/server/services/transaction";
import * as UserService from "@/server/services/user";
import * as Repository from "../repository/group";
import { getUsersByEmail, getUsersByIds } from "./user";

export async function getGroups(userId: string, active?: boolean) {
  const data = await Repository.getAllByUserId(userId, active);
  const userIds = data.map((group) => group.user_id);
  const membersIds =
    data.flatMap((group) => group.members?.map((member) => member.user_id)) ||
    [];
  const combinedIds = [...userIds, ...membersIds].filter(
    (id): id is string => id !== undefined,
  );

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
    user_id: userId,
    features: { ...values.features, expenses: true }, // Expenses feature is always enabled
    ...(isShared && {
      members: [{ user_id: userId, expense_split_percentage: 100 }],
    }),
  };
  return await Repository.create(payload);
}

export async function updateGroup(
  userId: string,
  id: string,
  values: GroupSchemaType,
) {
  const foundGroup = await Repository.getById(id);
  if (!foundGroup) {
    throw notFoundError("Group not found");
  }
  if (!hasAccess(userId, [foundGroup.user_id])) {
    throw forbiddenError("You are not allowed to update this group");
  }

  const shouldInitializeMembers =
    values.type === "shared" && foundGroup.members?.length === 0;

  const payload = {
    ...values,
    features: { ...values.features, expenses: true }, // Expenses feature is always enabled
    ...(shouldInitializeMembers && {
      members: [{ user_id: userId, expense_split_percentage: 100 }],
    }),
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
  members: GroupMemberSchemaType[],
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
      } ${Math.abs(difference)}%`,
    );
  }

  const emails = members.map((member) => member.email);
  const users = await getUsersByEmail(emails);

  if (!users || users.length === 0) {
    throw notFoundError("Users not found");
  }

  if (users.length !== members.length) {
    const missingEmails = emails.filter(
      (email) => !users.some((user) => user.email === email),
    );
    if (missingEmails.length > 0) {
      throw notFoundError(
        `Users with the following emails not found: ${missingEmails.join(", ")}`,
      );
    } else {
      throw badRequestError(
        `User ${user?.email} is already a member of this group`,
      );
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
    const users = await getUsersByIds(
      data.members.map((member) => member.user_id),
    );
    if (!users) throw notFoundError("Users not found");
    return mapUserDetailsToGroup(mapGroupForResponse(data), users);
  }

  return mapGroupForResponse(data);
}

export async function createDefaultGroup(userId: string) {
  const existing = await Repository.getAllByUserId(userId);

  if (existing && existing.length > 0) return;

  return await Repository.createDefaultGroup({
    ...DEFAULT_GROUP,
    user_id: userId,
  });
}
