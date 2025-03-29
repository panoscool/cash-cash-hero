"use client";

import { TSettlement } from "@/lib/types/settlements";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import { Divider, List, ListItemButton, ListItemText } from "@mui/material";
import dayjs from "dayjs";
import Link from "next/link";
import { Fragment } from "react";

function FeedbackIcon({ settlement }: { settlement: TSettlement["periods"][number] }) {
  const isSameMonth = dayjs(settlement.period).isSame(dayjs(), "month");

  if (isSameMonth) {
    return <AccessTimeIcon />;
  }
  if (settlement.is_settled) {
    return <CheckCircleOutlineRoundedIcon color="success" />;
  }

  return <HighlightOffRoundedIcon color="error" />;
}

export function SettlementsList({ data }: { data: TSettlement }) {
  return (
    <List>
      {data?.periods?.map((item, index, self) => (
        <Fragment key={`${index}-${item.period}`}>
          <ListItemButton
            component={Link}
            href={`/groups/${data.group_id}?period=${item.period}`}
            sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
          >
            <ListItemText primary={dayjs(item.period).format("MMMM")} />
            <FeedbackIcon settlement={item} />
          </ListItemButton>
          {index !== self.length - 1 && <Divider />}
        </Fragment>
      ))}
    </List>
  );
}
