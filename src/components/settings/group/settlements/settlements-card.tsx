"use client";

import { Empty } from "@/components/empty";
import { TSettle, TSettlementExtended } from "@/lib/types/settlements";
import { handleError } from "@/lib/utils/errors/handle-error";
import { areMembersSettled } from "@/lib/utils/settlement";
import { updateSettlementsAction } from "@/server/actions/settlement";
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
import { enqueueSnackbar } from "notistack";
import { Fragment, useState, useTransition } from "react";
import { mutate } from "swr";
import { FeedbackIcon } from "./feedback-icon";
import { SettlementsList } from "./settlements-list";
import { update } from "@/hooks/use-service";

type Props = {
  data: TSettlementExtended[] | undefined;
  currency: string;
};

export function SettlementsCard({ data, currency }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleClick = (period: string) => {
    setOpen((prev) => (prev === period ? null : period));
  };

  const isOpen = (period: string) => period === open;

  const settleMember = (data: TSettle) => {
    if (!confirm(`Are you sure you want to ${data.settle ? "unsettle" : "settle"} this member?`)) {
      return;
    }

    startTransition(() => {
      updateSettlementsAction(data)
        .then((res) => {
          if (res.status === "SUCCESS") {
            mutate((key) => update(key, ["settlements", "settlement"]));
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
      {data?.map((item) => (
        <Fragment key={item.id}>
          <Card sx={{ mb: 1 }}>
            <CardHeader
              title={dayjs(item.period).format("MMMM")}
              subheader={<span>{areMembersSettled(item.members) ? "Settled" : "Unsettled"}</span>}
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
          </Card>
          <Collapse in={isOpen(item.period)} timeout="auto" unmountOnExit>
            <Empty
              showIcon
              loading={false}
              hasData={!!item.members.length}
              emptyState="No settlements yet"
              sx={{ mt: 4, mb: 4 }}
              iconSx={{ fontSize: 52 }}
            >
              <CardContent>
                <SettlementsList
                  members={item.members}
                  currency={currency}
                  isPending={isPending}
                  onSettle={(id: string, settle: boolean) =>
                    settleMember({ settlement_id: item.id, member_ids: [id], settle })
                  }
                />
              </CardContent>
            </Empty>
          </Collapse>
        </Fragment>
      ))}
    </Box>
  );
}
