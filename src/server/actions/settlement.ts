"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { TSettlementUpdate } from "@/lib/types/settlements";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as SettlementService from "@/server/services/settlement";

export async function updateSettlementAction(data: Omit<TSettlementUpdate, "updated_by">) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      throw unauthorizedError();
    }

    await SettlementService.updateSettlement(user.id, { ...data, updated_by: user.id });

    return { success: "Settlement updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
