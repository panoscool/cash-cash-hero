"use client";

import { InputDate } from "@/components/form-fields/input-date";
import { InputField } from "@/components/form-fields/input-field";
import { BudgetFormType, BudgetSchema, BudgetSchemaType } from "@/lib/schema/budget";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Grid } from "@mui/material";
import dayjs from "dayjs";
import { Controller, useForm } from "react-hook-form";

type Props = {
  onClose: () => void;
  initial?: Partial<BudgetFormType>;
};

const INITIAL: BudgetFormType = {
  group_id: "",
  period: dayjs().format("YYYY-MM"),
  amount: "",
};

export function BudgetForm({ onClose, initial }: Props) {
  const form = useForm({
    resolver: zodResolver(BudgetSchema),
    values: { ...INITIAL, ...initial },
  });

  const onSubmit = async (values: BudgetSchemaType) => {
    console.log("values", values);
  };

  console.log("form errors", form.formState.errors);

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
              slotProps={{ textField: { error: Boolean(formState.errors.period) } }}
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
        <Button fullWidth type="submit" variant="outlined">
          Save
        </Button>
      </Grid>
    </Grid>
  );
}
