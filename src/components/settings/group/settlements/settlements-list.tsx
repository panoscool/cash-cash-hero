"use client";

import { TSettlementExtended } from "@/lib/types/settlements";
import { formatCurrency } from "@/lib/utils/format-number";
import { getInitials } from "@/lib/utils/text-transform";
import {
  Avatar,
  Box,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";

type Props = {
  data: TSettlementExtended;
  currency?: string;
  isPending: boolean;
  onSettle: (groupId: string, period: string, from: string, settled: boolean) => void;
};

export function SettlementsList({ data, currency, isPending, onSettle }: Props) {
  const { group_id, period, members } = data;

  return (
    <List disablePadding>
      {members.map(({ from, to, from_user, to_user, amount, settled }, idx, self) => (
        <ListItem key={`${from}-${to}`} disableGutters>
          <ListItemAvatar>
            <Avatar src={from_user?.picture || undefined}>{getInitials(from_user?.name)}</Avatar>
          </ListItemAvatar>
          <ListItemText primary={from_user?.name} secondary={`Owes ${to_user?.name}`} />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <Typography fontWeight="bold">{formatCurrency(amount, currency)}</Typography>
            <Chip
              clickable
              size="small"
              disabled={isPending}
              onClick={() => onSettle(group_id, period, from, settled)}
              color={settled ? "success" : "error"}
              label={settled ? "Settled" : "Unsettled"}
            />
          </Box>

          {idx < self.length - 1 && <Divider sx={{ my: idx < self.length - 1 ? 2 : 0 }} />}
        </ListItem>
      ))}
    </List>
  );
}
