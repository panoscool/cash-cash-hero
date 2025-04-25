"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as SettlementService from "@/server/services/settlement";

export async function updateSettlementAction(
  groupId: string,
  period: string,
  settledUserId: string
) {
  try {
    const user = await getCurrentUser();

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

export async function updateSettlementsAction(
  groupId: string,
  period: string,
  settledUserIds: string[]
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      throw unauthorizedError();
    }

    await SettlementService.updateSettlementMembers(user.id, groupId, period, settledUserIds);

    return { success: "Settlement updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
