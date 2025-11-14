"use client";

import { InfoOutlined } from "@mui/icons-material";
import { Stack, Tooltip } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import dayjs from "dayjs";
import { Fragment } from "react";
import { Emoji } from "@/components/emoji";
import type { TGroup, TGroupExtended } from "@/lib/types/group";
import type { TTransactionGrouped } from "@/lib/types/transaction";
import { stringToColorRGBA } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { isMemberExtended } from "@/lib/utils/group";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";

type TDayTotal = Pick<TTransactionGrouped, "currency" | "expenses" | "incomes">;

const DayTotal = ({ incomes, expenses, currency }: TDayTotal) => {
  const total = incomes > 0 ? incomes - expenses : expenses;

  return (
    <Stack direction="row" alignItems="center" gap={1} pt={1.4} pr={2}>
      <Typography component="span" fontWeight="bold">
        {formatCurrency(total, currency)}
      </Typography>

      {incomes > 0 && expenses > 0 && (
        <Tooltip
          title={
            <Typography variant="caption">
              Incomes: {formatCurrency(incomes, currency)} <br />
              Expenses: {formatCurrency(expenses, currency)}
            </Typography>
          }
        >
          <InfoOutlined fontSize="small" sx={{ color: "text.secondary" }} />
        </Tooltip>
      )}
    </Stack>
  );
};

export type DialogData =
  | TTransactionGrouped["transactions"][number]
  | undefined;

type Props = {
  transactionGroup: TTransactionGrouped;
  group?: TGroup | TGroupExtended | null;
  setTransaction: (data: DialogData) => void;
};

export const ListItemCard = ({
  transactionGroup,
  group,
  setTransaction,
}: Props) => {
  const isSharedGroup = group?.type === "shared";
  const { date, transactions, incomes, expenses, currency } = transactionGroup;

  const avatarColor = (dayString: string) => {
    return { sx: { bgcolor: stringToColorRGBA(dayString) } };
  };

  const formatDate = (fmt: "DD" | "dddd" | "MMMM YYYY") =>
    dayjs(date).format(fmt);

  const getUserName = (userId: string): string => {
    const member = group?.members?.find((m) => m.user_id === userId);
    return isMemberExtended(member) ? member.name : "Unknown";
  };

  return (
    <Card variant="outlined" sx={{ mb: 1 }}>
      <CardHeader
        title={formatDate("dddd")}
        subheader={formatDate("MMMM YYYY")}
        avatar={
          <Avatar aria-label="day" {...avatarColor(formatDate("dddd"))}>
            {formatDate("DD")}
          </Avatar>
        }
        action={
          <DayTotal currency={currency} incomes={incomes} expenses={expenses} />
        }
        sx={{ backgroundColor: stringToColorRGBA(formatDate("dddd"), 0.09) }}
      />

      <CardContent>
        <List disablePadding>
          {transactions.map((transaction, index, self) => (
            <Fragment key={transaction.id}>
              <ListItem
                disableGutters
                onClick={() => setTransaction(transaction)}
              >
                <ListItemButton>
                  <ListItemIcon sx={{ color: "initial" }}>
                    <Emoji
                      symbol={transaction.category.icon}
                      sx={{ fontSize: 28 }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={capitalizeFirstLetter(transaction.description)}
                    secondary={
                      isSharedGroup
                        ? getUserName(transaction.user_id)
                        : capitalizeFirstLetter(transaction.category.name)
                    }
                  />
                  <Typography>
                    {formatCurrency(transaction.amount, currency)}
                  </Typography>
                </ListItemButton>
              </ListItem>

              {index === self.length - 1 ? null : <Divider component="li" />}
            </Fragment>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};
