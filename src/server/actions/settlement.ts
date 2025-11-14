"use server";

import { requireUser } from "@/lib/data/require-user";
import type { ServerActionResponse } from "@/lib/types/common";
import type { TSettle } from "@/lib/types/settlements";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as SettlementService from "@/server/services/settlement";

export async function updateSettlementsAction(
  data: TSettle,
): Promise<ServerActionResponse> {
  try {
    const user = await requireUser();
    await SettlementService.updateSettlementMembers(user.id, data);

    return { status: "SUCCESS", message: "Settlement updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
