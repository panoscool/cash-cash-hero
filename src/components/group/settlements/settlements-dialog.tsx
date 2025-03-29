"use client";

import { ModalDialog } from "@/components/modal-dialog";
import { useSettlements } from "@/hooks/use-service";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SettlementsList } from "./settlements-list";
import { Empty } from "@/components/empty";
import { EDialogs } from "@/lib/types/common";

const currentYear = dayjs();

const Filters = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  gap: theme.spacing(2),
  marginTop: theme.spacing(1),
}));

export function SettlementsDialog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [year, setYear] = useState<dayjs.Dayjs | null>(currentYear);

  const { data: settlements, isLoading } = useSettlements(
    searchParams.get(EDialogs.Settlement),
    dayjs(year).format("YYYY")
  );

  const handleClose = () => {
    router.push(pathname);
  };

  const open = searchParams.has(EDialogs.Settlement);

  const totalRecords = settlements?.periods?.length || 0;

  return (
    <ModalDialog title="Settlements" open={open} onClose={handleClose}>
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
    </ModalDialog>
  );
}
