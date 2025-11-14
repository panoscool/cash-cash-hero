import "server-only";

import dayjs from "dayjs";
import type { TSettle } from "@/lib/types/settlements";
import type { TExpense } from "@/lib/types/transaction";
import { buildSettlementMembers } from "@/lib/utils/calculations/calculate-expenses-split";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { hasSplits } from "@/lib/utils/group";
import {
  mapSettlementsForResponse,
  mapUserNameToSettlements,
} from "@/lib/utils/settlement";
import { hasAccess } from "@/lib/utils/user";
import * as GroupServices from "@/server/services/group";
import * as GroupRepository from "../repository/group";
import * as Repository from "../repository/settlement";
import * as TxtRepository from "../repository/transaction";
import { getUsersByIds } from "./user";

export async function getSettlements(
  userId: string,
  groupId: string,
  year: string,
) {
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((m) => m.user_id) || [];

  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to access this settlement");
  }

  const settlements = await Repository.getByGroupIdAndYear(groupId, year);

  const involvedUserIds = Array.from(
    new Set(
      settlements?.flatMap((s) => s.members.flatMap((m) => [m.from, m.to])) ||
        [],
    ),
  );

  const users = await getUsersByIds(involvedUserIds);

  return mapUserNameToSettlements(
    settlements.map(mapSettlementsForResponse),
    users,
  );
}

export async function getSettlement(
  userId: string,
  groupId: string,
  period: string,
) {
  const group = await GroupServices.getGroup(userId, groupId);
  const userIds = group.members?.map((m) => m.user_id) || [];

  if (!hasAccess(userId, userIds)) {
    throw forbiddenError("You are not allowed to access this settlement");
  }

  const settlement = await Repository.getByGroupIdAndPeriod(groupId, period);

  if (!settlement) return [];

  const involvedUserIds = Array.from(
    new Set(settlement.members.flatMap((m) => [m.from, m.to])),
  );

  const users = await getUsersByIds(involvedUserIds);

  return mapUserNameToSettlements(
    [mapSettlementsForResponse(settlement)],
    users,
  );
}

export async function updateSettlementMembers(userId: string, data: TSettle) {
  const { settlement_id, member_ids, settle } = data;

  const existing = await Repository.getById(settlement_id);

  if (!existing) {
    throw notFoundError("Settlement not found");
  }

  await GroupServices.getGroup(userId, existing.group_id);

  return await Repository.updateMembersByIds(
    existing._id,
    member_ids,
    settle,
    userId,
  );
}

export async function syncSettlementMembers(groupId: string, date: string) {
  const group = await GroupRepository.getById(groupId);

  if (group?.type === "personal" || !hasSplits(group?.members)) return;

  const period = dayjs(date).format("YYYY-MM");
  const expenses = await TxtRepository.getExpensesByGroupIdAndPeriod(
    groupId,
    period,
  );
  const members = buildSettlementMembers(expenses as unknown as TExpense[]);
  return Repository.upsert(groupId, period, members);
}

export async function deleteSettlements(groupId: string) {
  const group = await GroupRepository.getById(groupId);

  if (group?.type === "personal") return;

  return await Repository.deleteByGroupId(groupId);
}

export async function deleteAllSettlements(groupIds: string[]) {
  return await Repository.deleteAllByGroupId(groupIds);
}
