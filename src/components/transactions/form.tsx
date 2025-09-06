"use client";

import { CalculatorDialog } from "@/components/calculator/calculator-dialog";
import { CURRENCIES, ENTRY_TYPES } from "@/constants";
import { useAppContext } from "@/context/app-context";
import { useIsMobile } from "@/hooks/use-breakpoint";
import { useCategories, useCurrencyExchange, useGroup, useGroups } from "@/hooks/use-service";
import {
  TransactionFormType,
  TransactionSchema,
  TransactionSchemaType,
} from "@/lib/schema/transaction";
import { TTransaction } from "@/lib/types/transaction";
import { sortedCategories } from "@/lib/utils/category";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { mapTransactionToFormValues } from "@/lib/utils/transaction";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalculateOutlined,
  CurrencyExchangeRounded,
  InfoOutlineRounded,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  ToggleButton,
  Tooltip,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputAutocomplete } from "../form-fields/input-autocomplete";
import {
  RenderCategory,
  RenderCurrency,
  RenderGroup,
} from "../form-fields/input-autocomplete-render-option";
import { InputDate } from "../form-fields/input-date";
import { InputField } from "../form-fields/input-field";
import { ToggleGroup } from "../toggle-group";
import { CurrencyExchangeTooltip } from "./currency-exchange-tooltip";
import { useActions } from "./use-actions";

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

export function TransactionForm({ transaction, onClose }: Props) {
  const isMobile = useIsMobile();
  const { user: currentUser } = useAppContext();
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isExchangeRateOpen, setIsExchangeRateOpen] = useState(false);
  const { action, isPending, onSubmitCreate, onSubmitUpdate, onDeleteTransaction } = useActions(
    transaction?.id,
    onClose
  );

  const form = useForm({
    resolver: zodResolver(TransactionSchema),
    values: transaction
      ? mapTransactionToFormValues(transaction)
      : { ...INITIAL_VALUES, user_id: currentUser?.id || "" },
  });

  const formValues = form.watch();

  const { data: groups = [] } = useGroups({ active: true });
  const { data: categories = [] } = useCategories(formValues.type);
  const { data: group } = useGroup(
    { groupId: formValues.group_id || groups?.[0]?.id, extended: true },
    (d) => form.setValue("group_id", d.id)
  );
  const { data: exchange } = useCurrencyExchange(formValues?.original_currency, group?.currency);

  const isEditing = !!transaction?.id;
  const isGroupShared = group?.type === "shared";
  const isExpense = formValues.type === "expense";

  const filteredCurrencies = CURRENCIES.filter((currency) => currency.value !== group?.currency);
  const filteredTypes = ENTRY_TYPES.filter((type) => group?.features[`${type}s`]);
  const members = group?.members?.sort(
    (a, b) => Number(b.expense_split_percentage) - Number(a.expense_split_percentage)
  );

  const onToggleExchangeRate = () => {
    setIsExchangeRateOpen(!isExchangeRateOpen);
    if (!formValues.original_amount) {
      form.setValue("amount", "");
      form.setValue("original_amount", "");
      form.setValue("original_currency", "");
    }
  };

  const buildTransaction = (data: TransactionSchemaType) => {
    const category = categories?.find((cat) => cat.name === data.category.name);

    return {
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
      component="form"
      autoComplete="off"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Grid size={12} sx={{ mb: 2 }}>
        <Controller
          name="type"
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <ToggleGroup
              exclusive
              value={value}
              onChange={onChange}
              options={filteredTypes.map((type) => ({ value: type, label: type }))}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="group_id"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputAutocomplete
              disableClearable
              value={value}
              options={groups?.map((group) => ({
                value: group.id,
                label: group.name,
              }))}
              inputProps={{
                label: "Group",
                placeholder: "Select a group",
                error: Boolean(formState.errors.group_id),
              }}
              getOptionLabel={(option) => capitalizeFirstLetter(option.label)}
              onChange={(_, newValue) => {
                // Reset the type in case the group does not support income
                if (formValues.type === "income" && newValue?.value) {
                  form.setValue("type", "expense");
                }
                onChange(newValue?.value);
              }}
              renderOptionComponent={({ option }) => <RenderGroup option={option} />}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="category.name"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputAutocomplete
              disableClearable
              value={value}
              options={sortedCategories(categories)?.map((category) => ({
                key: category.icon,
                value: category.name,
                label: category.name,
              }))}
              inputProps={{
                label: "Category",
                placeholder: "Select a category",
                error: Boolean(formState.errors.category),
              }}
              getOptionLabel={(option) => `${option.key}  ${capitalizeFirstLetter(option.label)}`}
              onChange={(_, newValue) => onChange(newValue?.value)}
              renderOptionComponent={({ option }) => <RenderCategory option={option} />}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="date"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputDate
              label="Date"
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
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: 1 }}>
          <Controller
            name="amount"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <InputField
                label="Amount"
                type="number"
                placeholder={`Amount in ${group?.currency}`}
                value={value}
                onChange={(e) => {
                  onChange(e.target.value);
                  form.setValue("original_amount", undefined);
                  form.setValue("original_currency", undefined);
                }}
                error={Boolean(formState.errors.amount)}
                slotProps={{
                  input: {
                    readOnly: isExchangeRateOpen,
                    endAdornment: (
                      <InputAdornment position="start">
                        <IconButton
                          type="button"
                          edge="end"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsCalcOpen(true);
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
          <Tooltip
            title={isExchangeRateOpen ? undefined : "Group is required to use currency exchange"}
          >
            <div>
              <ToggleButton
                disabled={!group?.currency}
                selected={isExchangeRateOpen}
                value={isExchangeRateOpen}
                onClick={onToggleExchangeRate}
              >
                <CurrencyExchangeRounded />
              </ToggleButton>
            </div>
          </Tooltip>
        </Box>
      </Grid>

      {isExchangeRateOpen && (
        <Grid
          container
          size={12}
          component={Card}
          variant="outlined"
          sx={(theme) => ({
            padding: theme.spacing(2),
            ...theme.applyStyles("light", {
              bgcolor: theme.palette.grey[50],
            }),
            ...theme.applyStyles("dark", {
              bgcolor: theme.palette.grey[800],
            }),
          })}
        >
          <Grid size={12}>
            <Typography fontWeight="bold" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              Currency exchange
              <Tooltip
                title={
                  <CurrencyExchangeTooltip
                    exchangeRate={exchange}
                    originalCurrency={formValues.original_currency}
                  />
                }
              >
                <InfoOutlineRounded fontSize="small" color="action" />
              </Tooltip>
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="original_currency"
              control={form.control}
              render={({ field: { onChange, value }, formState }) => (
                <InputAutocomplete
                  disableClearable
                  value={value}
                  options={filteredCurrencies}
                  inputProps={{
                    label: "Currency",
                    error: Boolean(formState.errors.original_currency),
                    placeholder: "Select a currency",
                  }}
                  getOptionLabel={(option) => option.value}
                  onChange={(_, newValue) => onChange(newValue?.value)}
                  renderOptionComponent={({ option }) => <RenderCurrency option={option} />}
                />
              )}
            />
            <Typography variant="caption">exchange to: {group?.currency || "-"}</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="original_amount"
              control={form.control}
              render={({ field: { onChange, value }, formState }) => (
                <InputField
                  type="number"
                  label="Currency amount"
                  placeholder={`Amount in ${form.getValues("original_currency")}`}
                  value={value}
                  onChange={(e) => {
                    onChange(e.target.value);
                    if (!isNaN(Number(e.target.value))) {
                      const convertedAmount = exchange.rate * Number(e.target.value);
                      form.setValue("amount", convertedAmount.toFixed(2).toString());
                    }
                  }}
                  error={Boolean(formState.errors.original_amount)}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="start">
                          <IconButton
                            type="button"
                            edge="end"
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsCalcOpen(true);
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
            <Typography variant="caption">
              exchange rate: {exchange?.rate?.toFixed(5) || "-"}
            </Typography>
          </Grid>
        </Grid>
      )}

      {isExpense && isGroupShared && (
        <Grid size={12}>
          <Controller
            name="user_id"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <Select value={value} onChange={onChange} error={Boolean(formState.errors.user_id)}>
                {members?.map((member) => (
                  <MenuItem key={member.user_id} value={member.user_id}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography>{member.name}</Typography>
                      <Typography variant="caption">
                        ({member.expense_split_percentage}%)
                      </Typography>
                    </Box>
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
            <InputField
              multiline
              rows={3}
              value={value}
              label="Description"
              onChange={onChange}
              placeholder="Description"
              error={Boolean(formState.errors.description)}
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
            fullWidth={isMobile}
            disabled={isPending}
            loading={isPending && action === "delete"}
            onClick={onDeleteTransaction}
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
        open={isCalcOpen}
        onClose={() => setIsCalcOpen(false)}
        onConfirm={(amount: string | null) => {
          if (amount) {
            if (isExchangeRateOpen) {
              form.setValue("amount", amount);
            } else {
              form.setValue("amount", amount);
            }
          }
          setIsCalcOpen(false);
        }}
      />
    </Grid>
  );
}
