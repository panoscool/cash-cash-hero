"use client";

import { Emoji } from "@/components/emoji";
import { useQs } from "@/hooks/use-qs";
import { EDialogs } from "@/lib/types/common";
import { TTransactionGrouped } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { stringToColorRGBA } from "@/lib/utils/string-to-color";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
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
import { useRouter } from "next/navigation";
import { Fragment } from "react";

type TDayTotal = Pick<TTransactionGrouped, "currency" | "expenses" | "incomes">;

const DayTotal = ({ incomes, expenses, currency }: TDayTotal) => {
  const total = incomes > 0 ? incomes - expenses : expenses;

  return (
    <Stack direction="row" gap={1} pt={1.4} pr={2}>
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
          <InfoOutlined fontSize="small" sx={{ color: (theme) => theme.palette.text.secondary }} />
        </Tooltip>
      )}
    </Stack>
  );
};

export const ListItemCard = ({ transactionGroup }: { transactionGroup: TTransactionGrouped }) => {
  const { qs } = useQs();
  const router = useRouter();

  const { date, transactions, incomes, expenses, currency } = transactionGroup;

  const handleClick = (id: string) => {
    router.push(qs({ [EDialogs.Transaction]: id }), { scroll: false });
  };

  const avatarColor = (dayString: string) => {
    return { sx: { bgcolor: stringToColorRGBA(dayString) } };
  };

  const formatDate = (fmt: "DD" | "dddd" | "MMMM YYYY") => dayjs(date).format(fmt);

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
        action={<DayTotal currency={currency} incomes={incomes} expenses={expenses} />}
        sx={{ backgroundColor: stringToColorRGBA(formatDate("dddd"), 0.09) }}
      />

      <CardContent>
        <List disablePadding>
          {transactions.map((transaction, index, self) => (
            <Fragment key={transaction.id}>
              <ListItem disableGutters onClick={() => handleClick(transaction.id)}>
                <ListItemButton>
                  <ListItemIcon>
                    <Emoji symbol={transaction.icon} sx={{ fontSize: 28 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={capitalizeFirstLetter(transaction.description)}
                    secondary={capitalizeFirstLetter(transaction.details || transaction.category)}
                  />
                  <Typography>{formatCurrency(transaction.amount, currency)}</Typography>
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
