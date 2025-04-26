"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { TransactionSchema, TransactionSchemaType } from "@/lib/schema/transaction";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as TransactionServices from "@/server/services/transaction";
import { revalidatePath } from "next/cache";

export async function createTransactionAction(values: TransactionSchemaType) {
  const { success, data } = TransactionSchema.safeParse(values);

  if (!success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await TransactionServices.createTransaction(user.id, data);

    revalidatePath("/groups");

    return { success: "Transaction created successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateTransactionAction(id: string, values: TransactionSchemaType) {
  const { success, data } = TransactionSchema.safeParse(values);

  if (!success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await TransactionServices.updateTransaction(user.id, id, data);

    revalidatePath("/groups");

    return { success: "Transaction updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function deleteTransactionAction(id: string) {
  if (!id) {
    return { error: "Transaction ID is required" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await TransactionServices.deleteTransaction(user.id, id);

    revalidatePath("/groups");

    return { success: "Transaction deleted successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
