"use client";

import {
  Avatar,
  Box,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";
import type { TSettlementExtended } from "@/lib/types/settlements";
import { formatCurrency } from "@/lib/utils/format-number";
import { getInitials } from "@/lib/utils/text-transform";

type Props = {
  members: TSettlementExtended["members"];
  currency?: string;
  isPending: boolean;
  onSettle: (userId: string, settled: boolean) => void;
};

export function SettlementsList({
  members,
  currency,
  isPending,
  onSettle,
}: Props) {
  return (
    <List disablePadding>
      {members.map(({ id, from, to, from_user, to_user, amount, settled }) => (
        <ListItem key={`${from}-${to}`} disableGutters>
          <ListItemAvatar>
            <Avatar src={from_user?.picture || undefined}>
              {getInitials(from_user?.name)}
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={from_user?.name}
            secondary={`owes ${to_user?.name}`}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <Typography fontWeight="bold">
              {formatCurrency(amount, currency)}
            </Typography>
            <Chip
              clickable
              size="small"
              disabled={isPending}
              onClick={() => onSettle(id, !settled)}
              color={settled ? "success" : "error"}
              label={settled ? "Settled" : "Unsettled"}
            />
          </Box>
        </ListItem>
      ))}
    </List>
  );
}
