"use client";

import { TSettlement, TSettlementExtended } from "@/lib/types/settlements";
import { formatCurrency } from "@/lib/utils/format-number";
import { getInitials } from "@/lib/utils/text-transform";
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
import { Fragment, useState } from "react";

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

  const handleClick = (period: string) => {
    setOpen((prev) => (prev === period ? null : period));
  };

  const isOpen = (period: string) => period === open;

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
                <ListItemButton key={member.user_id}>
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
