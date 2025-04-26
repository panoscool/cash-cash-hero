import "server-only";

import { TExpense } from "@/lib/types/transaction";
import { buildSettlementMembers } from "@/lib/utils/calculations/calculate-expenses-split";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { mapUserNameToSettlements } from "@/lib/utils/settlement";
import { hasAccess } from "@/lib/utils/user";
import * as GroupServices from "@/server/services/group";
import * as TransactionServices from "@/server/services/transaction";
import dayjs from "dayjs";
import * as Repository from "../repository/settlement";
import { getUsersByIds } from "./user";
import { TSettle } from "@/lib/types/settlements";

type CreateSettlement = { groupId: string; date: string; createdBy: string };

export async function createSettlement(data: CreateSettlement) {
  const existing = await Repository.getByGroupIdAndPeriod(
    data.groupId,
    dayjs(data.date).format("YYYY-MM")
  );

  if (existing) return;

  return await Repository.create({
    group_id: data.groupId,
    period: dayjs(data.date).format("YYYY-MM"),
    settled: false,
    created_by: data.createdBy,
  });
}

export async function getSettlements(userId: string, groupId: string, period: string) {
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((member) => member.user_id) || [];

  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to access this settlement");
  }

  const settlements = await Repository.getByGroupIdAndYear(groupId, period);

  const users = await getUsersByIds(
    settlements?.flatMap((settlement) => settlement.members.map((member) => member.user_id)) || []
  );

  return mapUserNameToSettlements(
    settlements?.map((settlement) => ({
      ...settlement,
      created_at: settlement.created_at.toISOString(),
      updated_at: settlement?.updated_at?.toISOString(),
    })),
    users
  );
}

export async function getSettlement(userId: string, groupId: string, period: string) {
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((member) => member.user_id) || [];

  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to access this settlement");
  }

  const settlement = await Repository.getByGroupIdAndPeriod(groupId, period);
  const users = await getUsersByIds(settlement?.members?.map((member) => member.user_id) || []);
  const cleanedSettlement = settlement
    ? [
        {
          ...settlement,
          created_at: settlement.created_at.toISOString(),
          updated_at: settlement?.updated_at?.toISOString(),
        },
      ]
    : [];

  return mapUserNameToSettlements(cleanedSettlement, users);
}

export async function updateSettlementMember(
  userId: string,
  groupId: string,
  period: string,
  settledUserId: string
) {
  const existing = await Repository.getByGroupIdAndPeriod(groupId, period);
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((member) => member.user_id) || [];

  if (!existing) {
    throw notFoundError("Settlement not found");
  }
  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to update this settlement");
  }

  const expenses = await TransactionServices.getExpensesByGroupIdAndPeriod(groupId, period);
  const members = buildSettlementMembers(expenses as unknown as TExpense[], [settledUserId]);

  return await Repository.updateById(existing._id, userId, members[0]);
}

export async function syncSettlementMembers(groupId: string, period: string, expenses: TExpense[]) {
  const members = buildSettlementMembers(expenses);
  return Repository.updateAllByGroupIdAndPeriod(groupId, period, members);
}

export async function updateSettlementMembers(data: TSettle) {
  const { userId, groupId, period, settledUserIds, unsettle } = data;

  const existing = await Repository.getByGroupIdAndPeriod(groupId, period);
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((member) => member.user_id) || [];

  if (!existing) {
    throw notFoundError("Settlement not found");
  }
  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to update this settlement");
  }

  const expenses = await TransactionServices.getExpensesByGroupIdAndPeriod(groupId, period);
  const members = buildSettlementMembers(expenses as unknown as TExpense[], settledUserIds, {
    unsettle,
  });

  return await Repository.updateAllByGroupIdAndPeriod(groupId, period, members);
}
