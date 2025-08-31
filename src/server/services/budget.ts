import "server-only";

import * as Repository from "@/server/repository/budget";
import * as GroupService from "@/server/services/group";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { hasAccess } from "@/lib/utils/user";

export async function listBudgets(userId: string, groupId: string, year: string) {
  const group = await GroupService.getGroup(userId, groupId);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");
  return await Repository.listByGroupAndYear(groupId, year);
}

export async function upsertBudget(
  userId: string,
  groupId: string,
  period: string,
  amount: number
) {
  const group = await GroupService.getGroup(userId, groupId);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");
  return await Repository.upsert(groupId, period, amount);
}
