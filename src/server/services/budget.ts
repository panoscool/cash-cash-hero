import "server-only";

import type { BudgetSchemaType } from "@/lib/schema/budget";
import type { TDateRange } from "@/lib/types/common";
import { mapBudgetForResponse } from "@/lib/utils/budget";
import { dateToPeriod, getDateRanges } from "@/lib/utils/date";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { hasAccess } from "@/lib/utils/user";
import * as Repository from "@/server/repository/budget";
import * as GroupService from "@/server/services/group";

export async function createBudget(userId: string, data: BudgetSchemaType) {
  const { group_id, period, amount } = data;

  const group = await GroupService.getGroup(userId, group_id);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");

  return await Repository.create(group_id, period, amount);
}

export async function updateBudget(
  userId: string,
  id: string,
  data: BudgetSchemaType,
) {
  const foundBudget = await Repository.getById(id);
  if (!foundBudget) throw notFoundError("Budget not found");

  const group = await GroupService.getGroup(userId, foundBudget.group_id);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");

  return Repository.updateById(id, data.period, data.amount);
}

export async function deleteBudget(userId: string, id: string) {
  const foundBudget = await Repository.getById(id);
  if (!foundBudget) throw notFoundError("Budget not found");

  const group = await GroupService.getGroup(userId, foundBudget.group_id);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");

  return Repository.deleteById(id);
}

export async function getBudget(userId: string, groupId: string, date: string) {
  const group = await GroupService.getGroup(userId, groupId);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");

  const budget = await Repository.getByGroupAndPeriod(
    groupId,
    dateToPeriod(date),
  );

  return mapBudgetForResponse(budget[0]);
}

export async function getBudgets(
  userId: string,
  groupId: string,
  year: string,
) {
  const group = await GroupService.getGroup(userId, groupId);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");

  const budgets = await Repository.getByGroupAndYear(groupId, year);

  return budgets.map(mapBudgetForResponse);
}

export async function getBudgetsByPeriodRange(
  userId: string,
  groupId: string,
  date: TDateRange,
) {
  const { start, end } = getDateRanges(date);
  const group = await GroupService.getGroup(userId, groupId);
  if (!group) throw notFoundError("Group not found");
  if (!hasAccess(userId, [group.user_id])) throw forbiddenError("Not allowed");

  return await Repository.getByGroupAndPeriodRange(groupId, {
    from: dateToPeriod(start),
    to: dateToPeriod(end),
  });
}
