"use client";

import { Empty } from "@/components/empty";
import { useQs } from "@/hooks/use-qs";
import { useSettlement } from "@/hooks/use-service";
import { TSettlementExtended } from "@/lib/types/settlements";
import { parseFormQuery } from "@/lib/utils/query-params";
import { Box, Card, Chip, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import { SettlementsList } from "./settlements-list";

const currentYear = dayjs();

const Filters = styled(Card)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

export function Settlements({ currency }: { currency: string }) {
  const { query } = useQs();
  const [year, setYear] = useState<dayjs.Dayjs | null>(currentYear);

  const groupId = parseFormQuery(query).id;

  const { data: settlements, isLoading } = useSettlement<TSettlementExtended[]>({
    groupId,
    year: dayjs(year).format("YYYY-MM"),
  });

  const totalRecords = settlements?.length || 0;
  const unsettledCount = settlements?.filter(
    (s) => !s.members?.every((member) => member.settled)
  ).length;

  return (
    <Box>
      <Typography mb={3}>
        See the status of your monthly expense settlements in one place.
      </Typography>

      <Filters>
        <Chip
          label={
            unsettledCount > 0
              ? `Unsettled (${unsettledCount})`
              : totalRecords <= 0
                ? "All settled"
                : null
          }
        />

        <DatePicker
          maxDate={currentYear}
          value={year}
          openTo="year"
          views={["year"]}
          yearsOrder="desc"
          onChange={setYear}
          sx={{ width: 180 }}
        />
      </Filters>

      <Box sx={{ width: { md: 520 } }}>
        <Empty
          sx={{ mt: 4, mb: 4 }}
          loading={isLoading}
          hasData={!!totalRecords}
          title="No settlements found"
          subtitle="There are no settlements for the selected period. Try changing the filter or check back later."
        >
          <SettlementsList data={settlements} currency={currency} />
        </Empty>
      </Box>
    </Box>
  );
}
