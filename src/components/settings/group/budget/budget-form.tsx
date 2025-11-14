"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Grid } from "@mui/material";
import dayjs from "dayjs";
import { Controller, useForm } from "react-hook-form";
import { InputDate } from "@/components/form-fields/input-date";
import { InputField } from "@/components/form-fields/input-field";
import { useAction } from "@/hooks/use-server-action";
import {
  type BudgetFormType,
  BudgetSchema,
  type BudgetSchemaType,
} from "@/lib/schema/budget";
import {
  createBudgetAction,
  updateBudgetAction,
} from "@/server/actions/budget";
import { FormActions } from "./form-actions";

type Props = {
  onClose: () => void;
  budgetId?: string;
  initial?: Partial<BudgetFormType>;
};

const INITIAL: BudgetFormType = {
  group_id: "",
  period: dayjs().format("YYYY-MM"),
  amount: "",
};

export function BudgetForm({ onClose, initial, budgetId }: Props) {
  const [isPending, runAction] = useAction();

  const form = useForm({
    resolver: zodResolver(BudgetSchema),
    values: { ...INITIAL, ...initial },
  });

  const onSubmit = async (values: BudgetSchemaType) => {
    if (budgetId) {
      runAction(updateBudgetAction, [budgetId, values], {
        refreshKeys: ["budgets"],
        onSuccess: onClose,
      });
    } else {
      runAction(createBudgetAction, [values], {
        refreshKeys: ["budgets"],
        onSuccess: onClose,
      });
    }
  };

  return (
    <Grid
      container
      spacing={1}
      component="form"
      autoComplete="off"
      justifyContent="center"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Grid size={{ xs: 12, md: 5 }}>
        <Controller
          name="period"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputDate
              value={dayjs(value)}
              onChange={(d) => onChange(dayjs(d).format("YYYY-MM"))}
              views={["year", "month"]}
              format="MMMM"
              slotProps={{
                textField: { error: Boolean(formState.errors.period) },
              }}
              helperText={formState.errors.period?.message}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 5 }}>
        <Controller
          name="amount"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              type="number"
              value={value}
              placeholder="Add amount"
              onChange={(e) => onChange(e.target.value)}
              error={Boolean(formState.errors.amount)}
              helperText={formState.errors.amount?.message}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 2 }}>
        <FormActions isPending={isPending} onClose={onClose} />
      </Grid>
    </Grid>
  );
}
