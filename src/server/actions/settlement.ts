"use server";

import { requireUser } from "@/lib/data/require-user";
import { ServerActionResponse } from "@/lib/types/common";
import { TSettle } from "@/lib/types/settlements";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as SettlementService from "@/server/services/settlement";
import { revalidatePath } from "next/cache";

export async function updateSettlementAction(
  groupId: string,
  period: string,
  settledUserId: string,
  unsettle?: boolean
): Promise<ServerActionResponse> {
  try {
    const user = await requireUser();
    await SettlementService.updateSettlementMember(
      user.id,
      groupId,
      period,
      settledUserId,
      unsettle
    );

    revalidatePath("/settings");

    return { status: "SUCCESS", message: "Settlement updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateSettlementsAction(
  data: Omit<TSettle, "userId">
): Promise<ServerActionResponse> {
  const { groupId, period, settledUserIds, unsettle } = data;

  try {
    const user = await requireUser();
    await SettlementService.updateSettlementMembers({
      userId: user.id,
      groupId,
      period,
      settledUserIds,
      unsettle,
    });

    revalidatePath("/settings");

    return { status: "SUCCESS", message: "Settlement updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
