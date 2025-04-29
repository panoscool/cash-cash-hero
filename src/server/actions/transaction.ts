"use server";

import { requireUser } from "@/lib/data/require-user";
import { TransactionSchema, TransactionSchemaType } from "@/lib/schema/transaction";
import { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as TransactionServices from "@/server/services/transaction";
import { revalidatePath } from "next/cache";

export async function createTransactionAction(
  values: TransactionSchemaType
): Promise<ServerActionResponse> {
  const { success, data } = TransactionSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    await TransactionServices.createTransaction(user.id, data);

    revalidatePath("/groups");

    return { status: "SUCCESS", message: "Transaction created successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateTransactionAction(
  id: string,
  values: TransactionSchemaType
): Promise<ServerActionResponse> {
  const { success, data } = TransactionSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    await TransactionServices.updateTransaction(user.id, id, data);

    revalidatePath("/groups");

    return { status: "SUCCESS", message: "Transaction updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteTransactionAction(id: string): Promise<ServerActionResponse> {
  if (!id) {
    return { status: "ERROR", message: "Transaction ID is required" };
  }

  try {
    const user = await requireUser();
    await TransactionServices.deleteTransaction(user.id, id);

    revalidatePath("/groups");

    return { status: "SUCCESS", message: "Transaction deleted successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
