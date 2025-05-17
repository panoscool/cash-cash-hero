import "server-only";

import { TExpense } from "@/lib/types/transaction";
import { buildSettlementMembers } from "@/lib/utils/calculations/calculate-expenses-split";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { mapUserNameToSettlements } from "@/lib/utils/settlement";
import { hasAccess } from "@/lib/utils/user";
import * as GroupServices from "@/server/services/group";
import dayjs from "dayjs";
import * as Repository from "../repository/settlement";
import * as GroupRepository from "../repository/group";
import * as TxtRepository from "../repository/transaction";
import { getUsersByIds } from "./user";
import { TSettle } from "@/lib/types/settlements";
import { hasSplits } from "@/lib/utils/group";

export async function getSettlements(userId: string, groupId: string, year: string) {
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((m) => m.user_id) || [];

  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to access this settlement");
  }

  const settlements = await Repository.getByGroupIdAndYear(groupId, year);

  const involvedUserIds = Array.from(
    new Set(settlements?.flatMap((s) => s.members.flatMap((m) => [m.from, m.to])) || [])
  );

  const users = await getUsersByIds(involvedUserIds);

  return mapUserNameToSettlements(
    settlements.map((s) => ({
      ...s,
      created_at: s.created_at.toISOString(),
      updated_at: s.updated_at?.toISOString(),
    })),
    users
  );
}

export async function getSettlement(userId: string, groupId: string, period: string) {
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((m) => m.user_id) || [];

  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to access this settlement");
  }

  const settlement = await Repository.getByGroupIdAndPeriod(groupId, period);

  if (!settlement) return [];

  const involvedUserIds = Array.from(new Set(settlement.members.flatMap((m) => [m.from, m.to])));

  const users = await getUsersByIds(involvedUserIds);

  return mapUserNameToSettlements(
    [
      {
        ...settlement,
        created_at: settlement.created_at.toISOString(),
        updated_at: settlement.updated_at?.toISOString(),
      },
    ],
    users
  );
}

export async function updateSettlementMember(
  userId: string,
  groupId: string,
  period: string,
  settledUserId: string,
  unsettle?: boolean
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

  const expenses = await TxtRepository.getExpensesByGroupIdAndPeriod(groupId, period);
  const members = buildSettlementMembers(expenses as unknown as TExpense[], [settledUserId], {
    unsettle,
  });

  return await Repository.updateById(existing._id, period, members[0], userId);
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

  const expenses = await TxtRepository.getExpensesByGroupIdAndPeriod(groupId, period);
  const members = buildSettlementMembers(expenses as unknown as TExpense[], settledUserIds, {
    unsettle,
  });

  return await Repository.updateAllById(existing._id, period, members, userId);
}

export async function syncSettlementMembers(groupId: string, date: string) {
  const group = await GroupRepository.getById(groupId);

  if (group?.type === "personal" || !hasSplits(group?.members)) return;

  const period = dayjs(date).format("YYYY-MM");
  const expenses = await TxtRepository.getExpensesByGroupIdAndPeriod(groupId, period);
  const members = buildSettlementMembers(expenses as unknown as TExpense[]);
  return Repository.updateAllByGroupIdAndPeriod(groupId, period, members);
}

export async function deleteSettlements(groupId: string) {
  const group = await GroupRepository.getById(groupId);

  if (group?.type === "personal") return;

  return await Repository.deleteByGroupId(groupId);
}

export async function deleteAllSettlements(groupIds: string[]) {
  return await Repository.deleteAllByGroupId(groupIds);
}
