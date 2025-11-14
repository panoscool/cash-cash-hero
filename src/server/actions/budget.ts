"use server";

import { requireUser } from "@/lib/data/require-user";
import { BudgetSchema, type BudgetSchemaType } from "@/lib/schema/budget";
import type { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as BudgetServices from "@/server/services/budget";

export async function createBudgetAction(
  values: BudgetSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = BudgetSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    await BudgetServices.createBudget(user.id, data);

    return { status: "SUCCESS", message: "Budget created successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateBudgetAction(
  id: string,
  values: BudgetSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = BudgetSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  if (!id) {
    return { status: "ERROR", message: "Budget ID is required" };
  }

  try {
    const user = await requireUser();
    await BudgetServices.updateBudget(user.id, id, data);

    return { status: "SUCCESS", message: "Budget updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteBudgetAction(
  id: string,
): Promise<ServerActionResponse> {
  if (!id) {
    return { status: "ERROR", message: "Budget ID is required" };
  }

  try {
    const user = await requireUser();
    await BudgetServices.deleteBudget(user.id, id);

    return { status: "SUCCESS", message: "Budget deleted successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
