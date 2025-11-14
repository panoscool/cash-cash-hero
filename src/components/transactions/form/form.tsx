"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button } from "@mui/material";
import dayjs from "dayjs";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CalculatorDialog } from "@/components/calculator/calculator-dialog";
import { useAppContext } from "@/context/app-context";
import { useIsMobile } from "@/hooks/use-breakpoint";
import { useAction } from "@/hooks/use-server-action";
import {
  useCategories,
  useCurrencyExchange,
  useGroup,
  useGroups,
} from "@/hooks/use-service";
import {
  type TransactionFormType,
  TransactionSchema,
  type TransactionSchemaType,
} from "@/lib/schema/transaction";
import type { TGroup } from "@/lib/types/group";
import type { TTransaction } from "@/lib/types/transaction";
import { mapTransactionToFormValues } from "@/lib/utils/transaction";
import {
  createTransactionAction,
  deleteTransactionAction,
  updateTransactionAction,
} from "@/server/actions/transaction";
import { FormFields, type TDialog } from "./form-fields";

const INITIAL_VALUES: TransactionFormType = {
  user_id: "",
  group_id: "",
  type: "expense",
  date: dayjs().format("YYYY-MM-DD"),
  category: { name: "", icon: "" },
  amount: "",
  currency: "AED",
  description: "",
};

type Props = { transaction?: TTransaction; onClose?: () => void };

const getGroupOptions = (formValues: TransactionFormType, groups: TGroup[]) => {
  return { groupId: formValues.group_id || groups?.[0]?.id, extended: true };
};

export function TransactionForm({ transaction, onClose }: Props) {
  const isMobile = useIsMobile();
  const [isPending, runAction] = useAction();
  const { user: currentUser, setDialogOpen } = useAppContext();
  const [action, setAction] = useState<"create" | "update" | "delete">(
    "create",
  );
  const [isDialogOpen, setIsDialogOpen] = useState<TDialog>({
    currency_exchange: false,
    calculator: false,
  });

  const form = useForm({
    resolver: zodResolver(TransactionSchema),
    values: transaction
      ? mapTransactionToFormValues(transaction)
      : { ...INITIAL_VALUES, user_id: currentUser?.id || "" },
  });

  const formValues = form.watch();

  const { data: groups = [], isLoading: isGroupsLoading } = useGroups({
    active: true,
  });
  const { data: categories = [], isLoading: isCategoriesLoading } =
    useCategories(formValues.type);
  const { data: group } = useGroup(getGroupOptions(formValues, groups), (d) =>
    form.setValue("group_id", d.id),
  );
  const { data: exchange } = useCurrencyExchange(
    formValues?.original_currency,
    group?.currency,
  );

  const isEditing = !!transaction?.id;
  const isGroupShared = group?.type === "shared";

  const members = group?.members?.sort(
    (a, b) =>
      Number(b.expense_split_percentage) - Number(a.expense_split_percentage),
  );

  const handleCalcClose = (amount: string | null) => {
    if (amount) {
      if (isDialogOpen?.currency_exchange) {
        form.setValue("original_amount", amount);
      } else {
        form.setValue("amount", amount);
      }
    }
    setIsDialogOpen((prev) => ({ ...prev, calculator: false }));
  };

  const actionOptions = {
    onSuccess: () => {
      onClose?.();
      setDialogOpen(false);
    },
    refreshKeys: [
      "transactions",
      "transactions-statistics",
      "statistics",
      "settlement",
    ],
  };

  const handleDelete = () => {
    if (!transaction?.id) return;

    if (confirm(`Are you sure you want to delete this transaction?`)) {
      setAction("delete");
      runAction(deleteTransactionAction, [transaction.id], actionOptions);
    }
  };

  const onSubmit = (data: TransactionSchemaType) => {
    const category = categories?.find((cat) => cat.name === data.category.name);

    const apiData = {
      ...data,
      category: {
        name: data.category.name,
        icon: category?.icon,
      },
      // Ideally the conversion should be done in the backend but this is to give visibility
      // to the user for the exchange rate
      ...(data.original_amount &&
        Number(data.original_amount) > 0 && {
          original_currency: data.original_currency,
          original_amount: data.original_amount,
          exchange_rate: exchange.rate,
        }),
      // Sending the split data from the ui in case later I provide the option to the user to modify
      // the split percentage, otherwise I can get the data inside the server directly from the group
      ...(isGroupShared && {
        expense_split: members?.map((m) => ({
          user_id: m.user_id,
          percentage: Number(m.expense_split_percentage),
        })),
      }),
    };

    if (isEditing) {
      setAction("update");
      runAction(
        updateTransactionAction,
        [transaction.id, apiData],
        actionOptions,
      );
    } else {
      setAction("create");
      runAction(createTransactionAction, [apiData], actionOptions);
    }
  };

  return (
    <Box
      component="form"
      autoComplete="off"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FormFields
        form={form}
        group={group}
        groups={groups}
        exchange={exchange}
        categories={categories}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        loading={{ groups: isGroupsLoading, categories: isCategoriesLoading }}
      />

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          flex: 1,
          gap: 1,
          mt: 2,
        }}
      >
        {isEditing && (
          <Button
            type="button"
            color="error"
            variant="outlined"
            fullWidth={isMobile}
            disabled={isPending}
            loading={isPending && action === "delete"}
            onClick={handleDelete}
          >
            Delete
          </Button>
        )}
        <Button
          type="submit"
          variant="contained"
          fullWidth={isMobile}
          disabled={isPending}
          loading={isPending && (action === "create" || action === "update")}
        >
          {isEditing ? "Update" : "Create"}
        </Button>
      </Box>

      <CalculatorDialog
        open={isDialogOpen.calculator}
        onConfirm={handleCalcClose}
        onClose={() =>
          setIsDialogOpen((prev) => ({ ...prev, calculator: false }))
        }
      />
    </Box>
  );
}
