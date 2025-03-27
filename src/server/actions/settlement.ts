"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { TSettlementUpdate } from "@/lib/types/settlements";
import * as SettlementService from "@/server/services/settlement";

export async function updateSettlementAction(data: Omit<TSettlementUpdate, "updated_by">) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await SettlementService.updateSettlement({ ...data, updated_by: user.id });

    return { success: "Settlement updated successfully" };
  } catch (error) {
    throw error;
  }
}
