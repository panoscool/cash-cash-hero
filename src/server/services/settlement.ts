import "server-only";

import { TSettlementUpdate } from "@/lib/types/settlements";
import dayjs from "dayjs";
import * as Repository from "../repository/settlement";
import * as GroupServices from "@/server/services/group";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { hasAccess } from "@/lib/utils/has-access";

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

export async function getSettlements(groupId: string, period?: string) {
  return await Repository.getByGroupIdAndYear(groupId, period);
}

export async function updateSettlement(userId: string, data: TSettlementUpdate) {
  const existing = await Repository.getByGroupIdAndPeriod(data.group_id, data.period);
  const group = await GroupServices.getGroup(data.group_id);

  if (!existing) {
    throw notFoundError("Settlement not found");
  }

  if (!hasAccess(userId, group.user_id)) {
    throw forbiddenError("You are not allowed to update this settlement");
  }

  return await Repository.updateById(existing._id, data);
}
