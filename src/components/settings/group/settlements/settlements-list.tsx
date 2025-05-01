"use client";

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
  Button,
  Collapse,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import Link from "next/link";
import { enqueueSnackbar } from "notistack";
import { Fragment, useState, useTransition } from "react";
import { mutate } from "swr";

function FeedbackIcon({ settlement }: { settlement: TSettlement }) {
  const isSameMonth = dayjs(settlement.period).isSame(dayjs(), "month");
  const isSettled = settlement.members.every((member) => member.settled);

  if (isSameMonth) {
    return <AccessTimeIcon />;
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
    <List>
      {data?.map((item, index, self) => (
        <Fragment key={`${index}-${item.period}`}>
          <ListItem
            secondaryAction={
              <>
                <Button
                  color="inherit"
                  component={Link}
                  href={`/groups/${item.group_id}?period=${item.period}`}
                >
                  View
                </Button>
                <IconButton edge="end" onClick={() => handleClick(item.period)} aria-label="expand">
                  {isOpen(item.period) ? <ExpandLessRounded /> : <ExpandMoreRounded />}
                </IconButton>
              </>
            }
          >
            <ListItemIcon>
              <FeedbackIcon settlement={item} />
            </ListItemIcon>
            <ListItemText primary={dayjs(item.period).format("MMMM")} />
          </ListItem>
          {(index !== self.length - 1 || isOpen(item.period)) && <Divider />}
          <Collapse in={isOpen(item.period)} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.members.map((member) => (
                <ListItemButton
                  key={member.user_id}
                  disabled={isPending}
                  onClick={() =>
                    settleMember(item.group_id, item.period, member.user_id, member.settled)
                  }
                >
                  <ListItemAvatar>
                    <Avatar sizes="small" src={member?.picture || ""}>
                      {getInitials(member?.name)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={member.name}
                    secondary={
                      member.settled ? (
                        <Typography color="success">Settled</Typography>
                      ) : (
                        <Typography color="error">Not settled</Typography>
                      )
                    }
                  />
                  {formatCurrency(member.amount, currency)}
                </ListItemButton>
              ))}
            </List>
          </Collapse>
        </Fragment>
      ))}
    </List>
  );
}
