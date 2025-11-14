"use client";

import { ExpandMoreRounded } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import dayjs from "dayjs";
import { useParams, useSearchParams } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { useSettlements } from "@/hooks/use-service";
import type { TGroupExtended } from "@/lib/types/group";
import type { TSettle, TSettlementExtended } from "@/lib/types/settlements";
import type { TTransactionGrouped } from "@/lib/types/transaction";
import { handleError } from "@/lib/utils/errors/handle-error";
import { isPeriodSettled } from "@/lib/utils/settlement";
import { updateSettlementsAction } from "@/server/actions/settlement";
import { SettlementsList } from "../settings/group/settlements/settlements-list";

type Props = {
  transactions: TTransactionGrouped[];
  group: TGroupExtended | null;
};

const formatDate = (
  date: string | null,
  fmt: "MMMM YYYY" | "YYYY-MM" | "YYYY",
) => {
  if (date) {
    return dayjs(date).format(fmt);
  }

  return dayjs().format(fmt);
};

export function ExpensesSplits({ group }: Props) {
  const { group_id } = useParams<{ group_id: string }>();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentPeriod = searchParams.get("period") || dayjs().format("YYYY-MM");

  const { data: settlements, mutate } = useSettlements<TSettlementExtended[]>({
    groupId: group_id,
    period: currentPeriod,
  });

  const isSettled = isPeriodSettled(settlements, currentPeriod);

  const handleSettle = (memberId?: string, settle?: boolean) => {
    if (!settlements?.length) return;

    if (
      !confirm(
        `Are you sure you want to ${isSettled ? "unsettle" : "settle"} the period ${formatDate(currentPeriod, "MMMM YYYY")}?`,
      )
    ) {
      return;
    }

    const membersIds = settlements.flatMap(({ members }) =>
      members.map((m) => m.id),
    );

    const payload: TSettle = {
      settlement_id: settlements[0].id,
      member_ids: memberId ? [memberId] : membersIds,
      settle: typeof settle !== "undefined" ? settle : !isSettled,
    };

    startTransition(() => {
      updateSettlementsAction(payload)
        .then((res) => {
          if (res.status === "SUCCESS") {
            mutate();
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
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreRounded />}
        aria-controls="panel1-split-content"
        id="panel1-split-header"
      >
        Expense split
      </AccordionSummary>
      <AccordionDetails>
        <Alert
          sx={{ mb: 2 }}
          severity={isSettled ? "success" : "info"}
          action={
            <Button
              size="small"
              variant="outlined"
              disabled={isPending}
              onClick={() => handleSettle()}
            >
              {isSettled ? "Unsettle" : "Settle"}
            </Button>
          }
        >
          The period {formatDate(currentPeriod, "MMMM YYYY")} is{" "}
          {isSettled ? "settled" : "unsettled"}.
        </Alert>

        <Card>
          <CardContent>
            {settlements?.map((item, index) => (
              <SettlementsList
                key={`${index}-${item.period}`}
                members={item.members}
                currency={group?.currency}
                isPending={isPending}
                onSettle={handleSettle}
              />
            ))}
          </CardContent>
        </Card>
      </AccordionDetails>
    </Accordion>
  );
}
