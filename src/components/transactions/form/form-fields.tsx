"use client";

import {
  CalculateOutlined,
  CurrencyExchangeRounded,
  InfoOutlineRounded,
} from "@mui/icons-material";
import {
  Box,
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
import { Controller, type useForm } from "react-hook-form";
import { CURRENCIES, ENTRY_TYPES } from "@/constants";
import type { TransactionFormType } from "@/lib/schema/transaction";
import type { TCategory } from "@/lib/types/category";
import type { FloatRateResponse } from "@/lib/types/common";
import type { TGroup, TGroupExtended } from "@/lib/types/group";
import { sortedCategories } from "@/lib/utils/category";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { InputAutocomplete } from "../../form-fields/input-autocomplete";
import {
  RenderCategory,
  RenderCurrency,
  RenderGroup,
} from "../../form-fields/input-autocomplete-render-option";
import { InputDate } from "../../form-fields/input-date";
import { InputField } from "../../form-fields/input-field";
import { ToggleGroup } from "../../toggle-group";
import { CurrencyExchangeTooltip } from "../currency-exchange-tooltip";

export type TDialog = Record<"calculator" | "currency_exchange", boolean>;

type Props = {
  groups: TGroup[];
  categories: TCategory[];
  group: TGroupExtended | null;
  exchange: FloatRateResponse[string];
  form: ReturnType<typeof useForm<TransactionFormType>>;
  isDialogOpen: TDialog;
  setIsDialogOpen: React.Dispatch<React.SetStateAction<TDialog>>;
  loading: { groups: boolean; categories: boolean };
};

export function FormFields(props: Props) {
  const {
    form,
    group,
    groups,
    categories,
    exchange,
    isDialogOpen,
    setIsDialogOpen,
    loading,
  } = props;

  const formValues = form.watch();

  const onToggleExchangeRate = () => {
    const isOpen = isDialogOpen?.currency_exchange;

    setIsDialogOpen((prev) => ({ ...prev, currency_exchange: !isOpen }));
    if (!formValues.original_amount) {
      form.setValue("amount", "");
      form.setValue("original_amount", "");
      form.setValue("original_currency", "");
    }
  };

  const onOpenCalculator = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsDialogOpen((prev) => ({ ...prev, calculator: true }));
  };

  const isGroupShared = group?.type === "shared";
  const isExpense = formValues.type === "expense";
  const isCurrencyExchangeOpen = isDialogOpen.currency_exchange;
  const filteredCurrencies = CURRENCIES.filter(
    (currency) => currency.value !== group?.currency,
  );
  const filteredTypes = ENTRY_TYPES.filter(
    (type) => group?.features[`${type}s`],
  );
  const members = group?.members?.sort(
    (a, b) =>
      Number(b.expense_split_percentage) - Number(a.expense_split_percentage),
  );

  return (
    <Grid container spacing={2}>
      <Grid size={12} sx={{ mb: 1 }}>
        <Controller
          name="type"
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <ToggleGroup
              exclusive
              value={value}
              onChange={onChange}
              options={filteredTypes.map((type) => ({
                value: type,
                label: type,
              }))}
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
              loading={loading.groups}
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
              renderOptionComponent={({ option }) => (
                <RenderGroup option={option} />
              )}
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
              loading={loading.categories}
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
              getOptionLabel={(option) =>
                `${option.key}  ${capitalizeFirstLetter(option.label)}`
              }
              onChange={(_, newValue) => onChange(newValue?.value)}
              renderOptionComponent={({ option }) => (
                <RenderCategory option={option} />
              )}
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
                    readOnly: isCurrencyExchangeOpen,
                    endAdornment: (
                      <InputAdornment position="start">
                        <IconButton
                          type="button"
                          edge="end"
                          onClick={onOpenCalculator}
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
            title={
              isCurrencyExchangeOpen
                ? undefined
                : "Group is required to use currency exchange"
            }
          >
            <div>
              <ToggleButton
                disabled={!group?.currency}
                selected={isCurrencyExchangeOpen}
                value={isCurrencyExchangeOpen}
                onClick={onToggleExchangeRate}
              >
                <CurrencyExchangeRounded />
              </ToggleButton>
            </div>
          </Tooltip>
        </Box>
      </Grid>

      {isCurrencyExchangeOpen && (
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
            <Typography
              fontWeight="bold"
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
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
                  renderOptionComponent={({ option }) => (
                    <RenderCurrency option={option} />
                  )}
                />
              )}
            />
            <Typography variant="caption">
              exchange to: {group?.currency || "-"}
            </Typography>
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
                      const convertedAmount =
                        exchange.rate * Number(e.target.value);
                      form.setValue(
                        "amount",
                        convertedAmount.toFixed(2).toString(),
                      );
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
                            onClick={onOpenCalculator}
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
              <Select
                value={value}
                onChange={onChange}
                error={Boolean(formState.errors.user_id)}
              >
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
              placeholder="Add description..."
              error={Boolean(formState.errors.description)}
            />
          )}
        />
      </Grid>
    </Grid>
  );
}
