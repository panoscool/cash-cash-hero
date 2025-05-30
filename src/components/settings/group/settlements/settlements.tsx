"use client";

import { Empty } from "@/components/empty";
import { useSettlement } from "@/hooks/use-service";
import { TGroupExtended } from "@/lib/types/group";
import { TSettlementExtended } from "@/lib/types/settlements";
import { Box, Card, Chip, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { Fragment, useState } from "react";
import { SettlementsList } from "./settlements-list";

const currentYear = dayjs();

const Filters = styled(Card)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

export function Settlements({ group }: { group: TGroupExtended }) {
  const [year, setYear] = useState<dayjs.Dayjs | null>(currentYear);

  const { data: settlements, isLoading } = useSettlement<TSettlementExtended[]>({
    groupId: group?.id,
    year: dayjs(year).format("YYYY-MM"),
  });

  const totalRecords = settlements?.length || 0;
  const unsettledCount = settlements?.filter(
    (s) => !s.members?.every((member) => member.settled)
  ).length;

  return (
    <Box>
      <Typography sx={{ mb: 3 }}>
        See the status of your monthly expense settlements in one place.
      </Typography>

      <Filters>
        <Chip label={unsettledCount > 0 ? `Unsettled (${unsettledCount})` : "All settled"} />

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
          showIcon
          sx={{ mt: 4, mb: 4 }}
          loading={isLoading}
          hasData={!!totalRecords}
          emptyState={
            <Fragment>
              <Typography>No settlements found</Typography>
              <Typography variant="body2" color="text.secondary">
                There are no settlements for the selected period. Try changing the filter or check
                back later.
              </Typography>
            </Fragment>
          }
        >
          <SettlementsList data={settlements} currency={group?.currency} />
        </Empty>
      </Box>
    </Box>
  );
}
