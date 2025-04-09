"use client";

import { CalculatorDialog } from "@/components/calculator/calculator-dialog";
import { Emoji } from "@/components/emoji";
import { useCategories, useGroup, useGroups } from "@/hooks/use-service";
import { TRANSACTION_TYPES } from "@/lib/constants";
import { TransactionSchema, TransactionSchemaType } from "@/lib/schema/transaction";
import { ETransactionType, TTransaction } from "@/lib/types/transaction";
import { getSplitMembers, mapTransactionToFormValues } from "@/lib/utils/form";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalculateOutlined } from "@mui/icons-material";
import {
  Box,
  Button,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useActions } from "./use-actions";
import { useAppContext } from "@/context/app-context";

const INITIAL_VALUES = {
  user_id: "",
  date: dayjs().format("YYYY-MM-DD"),
  group_id: "",
  type: ETransactionType.Expense,
  category: "",
  amount: "",
  currency: "AED",
  description: "",
  details: "",
};

export function TransactionForm({ transaction }: { transaction?: TTransaction }) {
  const { user: currentUser } = useAppContext();
  const [openCalc, setOpenCalc] = useState(false);
  const { isPending, onSubmitCreate, onSubmitUpdate, onDeleteTransaction } = useActions(
    transaction?.id
  );

  const form = useForm({
    resolver: zodResolver(TransactionSchema),
    values: transaction
      ? mapTransactionToFormValues(transaction)
      : { ...INITIAL_VALUES, user_id: currentUser?.id || "" },
  });

  const formValues = form.watch();

  const { data: groups } = useGroups();
  const { data: categories } = useCategories(); // TODO: filter by transaction type
  const { data: group } = useGroup(formValues.group_id);

  const members = getSplitMembers(group?.members);

  const isEditing = !!transaction?.id;
  const isSplitEnabled = members.length > 1;
  const isExpense = formValues.type === ETransactionType.Expense;

  const buildTransaction = (data: TransactionSchemaType) => {
    return {
      ...data,
      ...(isSplitEnabled && {
        expense_split: members.map((m) => ({
          user_id: m.user_id,
          percentage: m.expense_split_percentage,
        })),
      }),
    };
  };

  const onSubmit = (data: TransactionSchemaType) => {
    const apiData = buildTransaction(data);

    if (isEditing) {
      onSubmitUpdate(apiData);
    } else {
      onSubmitCreate(apiData);
    }
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{ pt: 2 }}
      component="form"
      autoComplete="off"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="date"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <DatePicker
              format="DD/MM/YYYY"
              value={value ? dayjs(value) : dayjs()}
              onChange={(date) => onChange(dayjs(date).format("YYYY-MM-DD"))}
              slotProps={{
                textField: {
                  error: Boolean(formState.errors.date),
                },
              }}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="amount"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <TextField
              type="number"
              placeholder="Amount"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.amount)}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="start">
                      <IconButton
                        type="button"
                        edge="end"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenCalc(true);
                        }}
                      >
                        <CalculateOutlined />
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 6 }}>
        <Controller
          name="type"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <Select
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.type)}
              renderValue={(value: string) => capitalizeFirstLetter(value)}
            >
              {TRANSACTION_TYPES.map((type) => (
                <MenuItem key={type} value={type}>
                  {capitalizeFirstLetter(type)}
                </MenuItem>
              ))}
            </Select>
          )}
        />
      </Grid>

      {/* <Grid size={{ xs: 6 }}>
        <Controller
          name="currency"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <Select
              value={value}
              onChange={onChange}
              renderValue={(value: string) => value}
              error={Boolean(formState.errors.currency)}
            >
              {CURRENCIES.map((currency) => (
                <MenuItem
                  key={currency.value}
                  value={currency.value}
                  sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}
                >
                  <Typography>{currency.value}</Typography>
                  <Typography variant="body2">{currency.label}</Typography>
                </MenuItem>
              ))}
            </Select>
          )}
        />
      </Grid> */}

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="group_id"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <Select
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.group_id)}
              renderValue={(value: string) => {
                const groupName = groups?.find((g) => g.id === value)?.name;
                return groupName ? capitalizeFirstLetter(groupName) : "Select group";
              }}
            >
              {groups?.map((group) => (
                <MenuItem key={group.id} value={group.id} disabled={!group.is_active}>
                  {group.name}
                </MenuItem>
              ))}
            </Select>
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="category"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <Select
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.category)}
              renderValue={(value: string) => capitalizeFirstLetter(value)}
            >
              {categories?.map((category) => (
                <MenuItem key={category.id} value={category.name}>
                  <Emoji symbol={category.icon} sx={{ fontSize: "24px", mr: 1 }} />
                  {capitalizeFirstLetter(category.name)}
                </MenuItem>
              ))}
            </Select>
          )}
        />
      </Grid>

      {isExpense && isSplitEnabled && (
        <Grid size={12}>
          <Controller
            name="user_id"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <Select value={value} onChange={onChange} error={Boolean(formState.errors.user_id)}>
                {members.map((member) => (
                  <MenuItem key={member.user_id} value={member.user_id}>
                    {member.name}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
        </Grid>
      )}

      <Grid size={12}>
        <Controller
          name="description"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <TextField
              value={value}
              onChange={onChange}
              placeholder="Description"
              error={Boolean(formState.errors.description)}
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Controller
          name="details"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <TextField
              multiline
              rows={2}
              value={value}
              onChange={onChange}
              placeholder="Add more details..."
              error={Boolean(formState.errors.details)}
              helperText={formState.errors.details?.message}
            />
          )}
        />
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "flex-end", flex: 1, gap: 1, mt: 2 }}>
        {isEditing && (
          <Button
            type="button"
            color="error"
            variant="outlined"
            disabled={isPending}
            onClick={onDeleteTransaction}
          >
            Delete
          </Button>
        )}
        <Button type="submit" variant="contained" disabled={isPending}>
          {isEditing ? "Update" : "Create"}
        </Button>
      </Box>

      <CalculatorDialog
        open={openCalc}
        onClose={() => setOpenCalc(false)}
        onConfirm={(amount: string | null) => {
          if (amount) {
            form.setValue("amount", amount);
          }
          setOpenCalc(false);
        }}
      />
    </Grid>
  );
}
