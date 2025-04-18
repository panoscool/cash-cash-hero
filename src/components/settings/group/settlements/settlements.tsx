"use client";

import { Empty } from "@/components/empty";
import { useQs } from "@/hooks/use-qs";
import { useSettlements } from "@/hooks/use-service";
import { parseFormQuery } from "@/lib/utils/query-params";
import { Box, Chip, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import { SettlementsList } from "./settlements-list";

const currentYear = dayjs();

const Filters = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  gap: theme.spacing(2),
  marginTop: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

export function Settlements() {
  const { query } = useQs();
  const [year, setYear] = useState<dayjs.Dayjs | null>(currentYear);

  const groupId = parseFormQuery(query).id;

  const { data: settlements, isLoading } = useSettlements(groupId, dayjs(year).format("YYYY-MM"));

  const unsettledCount = settlements?.filter((settlement) => !settlement.settled).length || 0;
  const totalRecords = settlements?.length || 0;

  return (
    <Box>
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

      <Typography noWrap variant="caption">
        records {totalRecords}
      </Typography>

      <Box sx={{ width: { md: 520 }, mt: 8 }}>
        <Empty
          sx={{ mb: 4 }}
          loading={isLoading}
          hasData={!!totalRecords}
          title="No settlements found"
          subtitle="There are no settlements for the selected period. Try changing the filter or check back later."
        >
          <SettlementsList data={settlements} />
        </Empty>
      </Box>
    </Box>
  );
}
