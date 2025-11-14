"use client";

import { AddRounded } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Collapse,
  Stack,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import dayjs from "dayjs";
import { Fragment, useState } from "react";
import { Empty } from "@/components/empty";
import { InputDate } from "@/components/form-fields/input-date";
import { useBudgets } from "@/hooks/use-service";
import type { TBudget } from "@/lib/types/budget";
import type { TGroupExtended } from "@/lib/types/group";
import { formatCurrency } from "@/lib/utils/format-number";
import { BudgetActions } from "./budget-actions";
import { BudgetBreakdown } from "./budget-breakdown";
import { BudgetForm } from "./budget-form";

const currentYear = dayjs();

const Filters = styled(Card)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

type Props = { group: TGroupExtended };

const monthIndex = (period: string) => dayjs(period, "YYYY-MM").month() + 1; // months are 0-indexed: Jan = 0, Aug = 7

export function BudgetList({ group }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [year, setYear] = useState<dayjs.Dayjs | null>(currentYear);
  const { data: budgets, isLoading } = useBudgets<TBudget[]>({
    groupId: group?.id,
    year: dayjs(year).format("YYYY-MM"),
  });

  const isOpen = (period: string) => period === open;

  const handleClick = (period: string) => {
    setOpen(isOpen(period) ? null : period);
  };

  const handleClose = () => {
    setOpen(null);
    setShowForm(false);
  };

  return (
    <Box>
      <Typography sx={{ mb: 3 }}>
        View, add, or edit your monthly budgets for the{" "}
        <strong>{group?.name}</strong> group.
      </Typography>

      <Filters>
        <Button startIcon={<AddRounded />} onClick={() => setShowForm(true)}>
          Add
        </Button>
        <div>
          <InputDate
            maxDate={currentYear}
            value={year}
            openTo="year"
            views={["year"]}
            yearsOrder="desc"
            onChange={setYear}
            sx={{ width: 120 }}
            slotProps={{
              popper: {
                sx: {
                  "& .MuiPaper-root": {
                    paddingTop: "24px",
                    paddingBottom: "16px",

                    "& .MuiDateCalendar-root": {
                      height: "auto",
                    },
                  },
                },
              },
            }}
          />
        </div>
      </Filters>

      <Collapse in={showForm || !budgets?.length} timeout="auto" unmountOnExit>
        <Empty
          showIcon
          loading={isLoading}
          hasData={showForm}
          emptyState={
            <Fragment>
              <Typography>No budgets found</Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
              >
                There are no budgets for the selected period. Try changing the
                filter or add a new budget.
              </Typography>
            </Fragment>
          }
          sx={{ mt: 4, mb: 4 }}
          iconSx={{ fontSize: 52 }}
        >
          <CardContent>
            <BudgetForm
              initial={{ group_id: group?.id }}
              onClose={() => setShowForm(false)}
            />
          </CardContent>
        </Empty>
      </Collapse>

      {budgets?.map((item) => (
        <Fragment key={item.id}>
          <Card sx={{ mb: 1 }}>
            <CardHeader
              title={
                <Typography sx={{ pb: 1 }}>
                  {formatCurrency(item.amount, group?.currency)}
                </Typography>
              }
              subheader={
                <BudgetBreakdown
                  amount={item.amount}
                  currency={group?.currency}
                  used={50}
                />
              }
              avatar={
                <Avatar
                  aria-label="month"
                  sx={(theme) => ({
                    width: 56,
                    height: 56,
                    color: theme.palette.text.primary,
                    bgcolor: theme.palette.grey[100],
                    ...theme.applyStyles("dark", {
                      color: theme.palette.common.white,
                      bgcolor: theme.palette.grey[800],
                    }),
                  })}
                >
                  <Stack alignItems="center">
                    {monthIndex(item.period)}
                    <Typography variant="caption">
                      {dayjs(item.period).format("MMM")}
                    </Typography>
                  </Stack>
                </Avatar>
              }
              action={
                <BudgetActions
                  budgetId={item.id}
                  onOpenEdit={() => handleClick(item.period)}
                />
              }
            />
          </Card>
          <Collapse in={isOpen(item.period)} timeout="auto" unmountOnExit>
            <CardContent>
              <BudgetForm
                budgetId={item.id}
                onClose={handleClose}
                initial={{
                  group_id: group?.id,
                  period: item.period,
                  amount: item.amount,
                }}
              />
            </CardContent>
          </Collapse>
        </Fragment>
      ))}
    </Box>
  );
}
