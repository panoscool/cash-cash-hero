"use client";

import { ExpandLessRounded, ExpandMoreRounded } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Collapse,
  IconButton,
} from "@mui/material";
import dayjs from "dayjs";
import Link from "next/link";
import { Fragment, useState } from "react";
import { useAction } from "@/hooks/use-server-action";
import type { TSettle, TSettlementExtended } from "@/lib/types/settlements";
import { areMembersSettled } from "@/lib/utils/settlement";
import { updateSettlementsAction } from "@/server/actions/settlement";
import { FeedbackIcon } from "./feedback-icon";
import { SettlementsList } from "./settlements-list";

type Props = {
  data: TSettlementExtended[] | undefined;
  currency: string;
};

export function SettlementsCard({ data, currency }: Props) {
  const [isPending, runAction] = useAction();
  const [open, setOpen] = useState<string | null>(null);

  const isOpen = (period: string) => period === open;

  const handleClick = (period: string) => {
    setOpen(isOpen(period) ? null : period);
  };

  const settleMember = (data: TSettle) => {
    if (
      confirm(
        `Are you sure you want to ${data.settle ? "unsettle" : "settle"} this member?`,
      )
    ) {
      runAction(updateSettlementsAction, [data], {
        refreshKeys: ["settlements", "settlement"],
      });
    }
  };

  return (
    <Box>
      {data?.map((item) => (
        <Fragment key={item.id}>
          <Card sx={{ mb: 1 }}>
            <CardHeader
              title={dayjs(item.period).format("MMMM")}
              subheader={
                <span>
                  {areMembersSettled(item.members) ? "Settled" : "Unsettled"}
                </span>
              }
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
                  <IconButton
                    onClick={() => handleClick(item.period)}
                    aria-label="expand"
                  >
                    {isOpen(item.period) ? (
                      <ExpandLessRounded />
                    ) : (
                      <ExpandMoreRounded />
                    )}
                  </IconButton>
                </>
              }
            />
          </Card>
          <Collapse in={isOpen(item.period)} timeout="auto" unmountOnExit>
            <CardContent>
              <SettlementsList
                members={item.members}
                currency={currency}
                isPending={isPending}
                onSettle={(id: string, settle: boolean) =>
                  settleMember({
                    settlement_id: item.id,
                    member_ids: [id],
                    settle,
                  })
                }
              />
            </CardContent>
          </Collapse>
        </Fragment>
      ))}
    </Box>
  );
}
