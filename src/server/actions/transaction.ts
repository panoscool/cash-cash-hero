"use server";

import { TransactionSchema, TransactionSchemaType } from "@/lib/schema/transaction";
import { ETransactionType } from "@/lib/types/transaction";
import * as TransactionServices from "@/server/services/transaction";
import * as SettlementService from "@/server/services/settlement";
import * as GroupService from "@/server/services/group";
import { revalidatePath } from "next/cache";
import { EGroupType } from "@/lib/types/group";
import dayjs from "dayjs";
import { getCurrentUser } from "@/lib/auth/current-user";

export async function createTransactionAction(values: TransactionSchemaType) {
  try {
    const { success, data } = TransactionSchema.safeParse(values);

    if (!success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await TransactionServices.createTransaction({
      ...data,
      user_id: data?.user_id || user.id,
      created_by: user.id,
    });

    const group = await GroupService.getGroup(data.group_id);

    if (data.type === ETransactionType.Expense && group?.type === EGroupType.Shared) {
      const existingSettlement = await SettlementService.getSettlement(
        data.group_id,
        dayjs(data.date).format("YYYY"),
        dayjs(data.date).format("YYYY-MM")
      );

      if (!existingSettlement) {
        await SettlementService.createSettlement({
          group_id: data.group_id,
          year: dayjs(data.date).format("YYYY"),
          periods: [{ period: dayjs(data.date).format("YYYY-MM"), is_settled: false }],
          created_by: user.id,
        });
      }
    }

    revalidatePath("/groups");

    return { success: "Transaction created successfully" };
  } catch (error) {
    throw error;
  }
}

export async function updateTransactionAction(id: string, values: TransactionSchemaType) {
  try {
    const { success, data } = TransactionSchema.safeParse(values);

    if (!success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await TransactionServices.updateTransaction(id, {
      ...data,
      user_id: data?.user_id || user.id,
      expense_split: data.type === ETransactionType.Expense ? data.expense_split : null,
      updated_by: user.id,
    });

    revalidatePath("/groups");

    return { success: "Transaction updated successfully" };
  } catch (error) {
    throw error;
  }
}

export async function deleteTransactionAction(id: string) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await TransactionServices.deleteTransaction(id);

    revalidatePath("/groups");

    return { success: "Transaction deleted successfully" };
  } catch (error) {
    throw error;
  }
}
