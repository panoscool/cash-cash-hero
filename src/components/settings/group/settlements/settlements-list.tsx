"use client";

import { Empty } from "@/components/empty";
import { TSettlement, TSettlementExtended } from "@/lib/types/settlements";
import { handleError } from "@/lib/utils/errors/handle-error";
import { formatCurrency } from "@/lib/utils/format-number";
import { getInitials } from "@/lib/utils/text-transform";
import { updateSettlementAction } from "@/server/actions/settlement";
import { ExpandLessRounded, ExpandMoreRounded } from "@mui/icons-material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Collapse,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import Link from "next/link";
import { enqueueSnackbar } from "notistack";
import { useState, useTransition } from "react";
import { mutate } from "swr";

function FeedbackIcon({ settlement }: { settlement: TSettlement }) {
  const isSameMonth = dayjs(settlement.period).isSame(dayjs(), "month");
  const isSettled = settlement.members.every((member) => member.settled);

  if (isSameMonth) {
    return <AccessTimeIcon color="primary" />;
  }
  if (isSettled) {
    return <CheckCircleOutlineRoundedIcon color="success" />;
  }

  return <HighlightOffRoundedIcon color="error" />;
}

export function SettlementsList({
  data,
  currency,
}: {
  data: TSettlementExtended[];
  currency: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleClick = (period: string) => {
    setOpen((prev) => (prev === period ? null : period));
  };

  const isOpen = (period: string) => period === open;

  const settleMember = (groupId: string, period: string, userId: string, unsettle: boolean) => {
    if (!confirm(`Are you sure you want to ${unsettle ? "unsettle" : "settle"} this member?`)) {
      return;
    }

    startTransition(() => {
      updateSettlementAction(groupId, period, userId, unsettle)
        .then((res) => {
          if (res.status === "SUCCESS") {
            mutate((key) => Array.isArray(key) && key.includes("groups"));
            enqueueSnackbar(res.message, { variant: "success" });
          }
          if (res.status === "ERROR") {
            enqueueSnackbar(res.message, { variant: "error" });
          }
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  return (
    <Box>
      {data?.map((item, index, self) => (
        <Card key={`${index}-${item.period}`} sx={{ mb: 1 }}>
          <CardHeader
            title={dayjs(item.period).format("MMMM")}
            avatar={
              <Avatar
                aria-label="feedback icon"
                sx={(theme) => ({
                  bgcolor: theme.palette.grey[100],
                  ...theme.applyStyles("dark", {
                    bgcolor: theme.palette.grey[800],
                  }),
                })}
              >
                <FeedbackIcon settlement={item} />
              </Avatar>
            }
            action={
              <>
                <Button
                  color="inherit"
                  component={Link}
                  href={`/groups/${item.group_id}?period=${item.period}`}
                >
                  View
                </Button>
                <IconButton onClick={() => handleClick(item.period)} aria-label="expand">
                  {isOpen(item.period) ? <ExpandLessRounded /> : <ExpandMoreRounded />}
                </IconButton>
              </>
            }
          />
          {(index !== self.length - 1 || isOpen(item.period)) && <Divider />}
          <Collapse in={isOpen(item.period)} timeout="auto" unmountOnExit>
            <Empty
              showIcon
              loading={false}
              hasData={!!item.members.length}
              emptyState="No settlements yet"
              sx={{ mt: 4, mb: 4 }}
              iconSx={{ fontSize: 52 }}
            >
              <CardContent component={List} disablePadding>
                {item.members.map(
                  ({ from, to, from_user, to_user, amount, settled }, idx, self) => (
                    <ListItem key={`${from}-${to}`} disableGutters>
                      <ListItemAvatar>
                        <Avatar src={from_user?.picture || undefined}>
                          {getInitials(from_user?.name)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText primary={from_user?.name} secondary={`Owes ${to_user?.name}`} />
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        <Typography fontWeight="bold">
                          {formatCurrency(amount, currency)}
                        </Typography>
                        <Chip
                          clickable
                          size="small"
                          disabled={isPending}
                          onClick={() => settleMember(item.group_id, item.period, from, settled)}
                          color={settled ? "success" : "error"}
                          label={settled ? "Settled" : "Unsettled"}
                        />
                      </Box>

                      {idx < self.length - 1 && (
                        <Divider sx={{ my: idx < self.length - 1 ? 2 : 0 }} />
                      )}
                    </ListItem>
                  )
                )}
              </CardContent>
            </Empty>
          </Collapse>
        </Card>
      ))}
    </Box>
  );
}
