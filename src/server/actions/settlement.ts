"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { TSettle } from "@/lib/types/settlements";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as SettlementService from "@/server/services/settlement";

export async function updateSettlementAction(
  groupId: string,
  period: string,
  settledUserId: string
) {
  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await SettlementService.updateSettlementMember(user.id, groupId, period, settledUserId);

    return { success: "Settlement updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateSettlementsAction(data: Omit<TSettle, "userId">) {
  const { groupId, period, settledUserIds, unsettle } = data;

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await SettlementService.updateSettlementMembers({
      userId: user.id,
      groupId,
      period,
      settledUserIds,
      unsettle,
    });

    return { success: "Settlement updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
