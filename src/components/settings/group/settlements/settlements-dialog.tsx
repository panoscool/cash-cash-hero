"use client";

import { Empty } from "@/components/empty";
import { FormDialog } from "@/components/form-dialog";
import { useQs } from "@/hooks/use-qs";
import { useSettlements } from "@/hooks/use-service";
import { parseFormQuery } from "@/lib/utils/query-params";
import { Box, Typography } from "@mui/material";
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
}));

export function SettlementsDialog() {
  const { query } = useQs();
  const [year, setYear] = useState<dayjs.Dayjs | null>(currentYear);

  const settlementId = parseFormQuery(query).id;

  const { data: settlements, isLoading } = useSettlements(settlementId, dayjs(year).format("YYYY"));

  const totalRecords = settlements?.periods?.length || 0;

  return (
    <FormDialog title="Settlements" form="settlements">
      <Filters>
        <Typography noWrap variant="caption">
          records {totalRecords}
        </Typography>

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

      <Box sx={{ width: { md: 520 }, mt: 6 }}>
        <Empty
          loading={isLoading}
          hasData={!!totalRecords}
          message="No settlements found"
          size={42}
        >
          <SettlementsList data={settlements} />
        </Empty>
      </Box>
    </FormDialog>
  );
}
