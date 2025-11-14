"use client";

import { Box, Card, Chip, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import dayjs from "dayjs";
import { Fragment, useState } from "react";
import { Empty } from "@/components/empty";
import { InputDate } from "@/components/form-fields/input-date";
import { useSettlements } from "@/hooks/use-service";
import type { TGroupExtended } from "@/lib/types/group";
import type { TSettlementExtended } from "@/lib/types/settlements";
import { SettlementsCard } from "./settlements-card";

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

  const { data: settlements, isLoading } = useSettlements<
    TSettlementExtended[]
  >({
    groupId: group?.id,
    year: dayjs(year).format("YYYY-MM"),
  });

  const totalRecords = settlements?.length || 0;
  const unsettledCount = settlements?.filter(
    (s) => !s.members?.every((member) => member.settled),
  ).length;

  return (
    <Box>
      <Typography sx={{ mb: 3 }}>
        See the status of your monthly expense settlements in one place for the{" "}
        <strong>{group?.name}</strong> group.
      </Typography>

      <Filters>
        <Chip
          label={
            unsettledCount > 0 ? `Unsettled (${unsettledCount})` : "All settled"
          }
        />
        <div>
          <InputDate
            maxDate={currentYear}
            value={year}
            openTo="year"
            views={["year"]}
            yearsOrder="desc"
            onChange={setYear}
            sx={{ width: 120 }}
            slotProps={{
              popper: {
                sx: {
                  "& .MuiPaper-root": {
                    paddingTop: "24px",
                    paddingBottom: "16px",

                    "& .MuiDateCalendar-root": {
                      height: "auto",
                    },
                  },
                },
              },
            }}
          />
        </div>
      </Filters>

      <Empty
        showIcon
        sx={{ mt: 4, mb: 4 }}
        loading={isLoading}
        hasData={!!totalRecords}
        emptyState={
          <Fragment>
            <Typography>No settlements found</Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
            >
              There are no settlements for the selected period. Try changing the
              filter or check back later.
            </Typography>
          </Fragment>
        }
      >
        <SettlementsCard data={settlements} currency={group?.currency} />
      </Empty>
    </Box>
  );
}
