"use server";

import { requireUser } from "@/lib/data/require-user";
import {
  TransactionSchema,
  type TransactionSchemaType,
} from "@/lib/schema/transaction";
import type { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as TransactionServices from "@/server/services/transaction";

export async function createTransactionAction(
  values: TransactionSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = TransactionSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    await TransactionServices.createTransaction(user.id, data);

    return { status: "SUCCESS", message: "Transaction created successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateTransactionAction(
  id: string,
  values: TransactionSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = TransactionSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    await TransactionServices.updateTransaction(user.id, id, data);

    return { status: "SUCCESS", message: "Transaction updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteTransactionAction(
  id: string,
): Promise<ServerActionResponse> {
  if (!id) {
    return { status: "ERROR", message: "Transaction ID is required" };
  }

  try {
    const user = await requireUser();
    await TransactionServices.deleteTransaction(user.id, id);

    return { status: "SUCCESS", message: "Transaction deleted successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
