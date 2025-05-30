"use client";

import { useQs } from "@/hooks/use-qs";
import { TPeriod } from "@/lib/types/common";
import { TGroup } from "@/lib/types/group";
import { formatDate, getAvailablePeriods } from "@/lib/utils/date";
import { adjustCurrentPeriod, getFiltersWithDefaults } from "@/lib/utils/filters";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { Card, Grid, MenuItem, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { InputDate } from "../form-fields/input-date";
import { InputSelect } from "../form-fields/input-select";

const BoxContainer = styled(Card)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  flexWrap: "wrap",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  marginBottom: theme.spacing(4),
}));

export function Filters({ groups }: { groups: TGroup[] }) {
  const router = useRouter();
  const { query, qs } = useQs<Record<string, string>>();

  const { group_id, from, to, period } = getFiltersWithDefaults({
    ...query,
    group_id: query.group_id || groups[0]?.id,
  });

  const handleSelectChange = (input: "period" | "group_id", value: string) => {
    router.push(qs({ [input]: value }), { scroll: false });
  };

  const updateQuery = (from: string, to: string, period: TPeriod) => {
    const availablePeriods = getAvailablePeriods(from, to);
    const newPeriod = adjustCurrentPeriod(period, availablePeriods);
    router.push(qs({ from, to, period: newPeriod }));
  };

  const handleDateChange = (input: "from" | "to", date: dayjs.Dayjs | null) => {
    const dateStr = formatDate(date);

    if (input === "from") {
      updateQuery(dateStr, to, period as TPeriod);
    } else {
      updateQuery(from, dateStr, period as TPeriod);
    }
  };

  const periods = getAvailablePeriods(from, to);

  return (
    <BoxContainer variant="outlined">
      <Typography variant="h6" fontWeight="bold">
        Dashboard
      </Typography>

      <Grid container spacing={2}>
        <Grid>
          <InputSelect
            label="Group"
            value={group_id}
            sx={{ minWidth: 120 }}
            onChange={(e) => handleSelectChange("group_id", e.target.value)}
          >
            {groups.map((group) => (
              <MenuItem key={group.id} value={group.id}>
                {capitalizeFirstLetter(group.name)}
              </MenuItem>
            ))}
          </InputSelect>
        </Grid>
        <Grid>
          <InputSelect
            label="Period"
            value={period}
            sx={{ minWidth: 120 }}
            onChange={(e) => handleSelectChange("period", e.target.value)}
          >
            {periods.map((period) => (
              <MenuItem key={period} value={period}>
                {capitalizeFirstLetter(period)}
              </MenuItem>
            ))}
          </InputSelect>
        </Grid>
        <Grid>
          <InputDate
            label="Date from"
            yearsOrder="desc"
            format="DD/MM/YYYY"
            maxDate={dayjs(to).subtract(1, "day")}
            value={dayjs(from)}
            onChange={(date) => handleDateChange("from", date)}
            sx={{ maxWidth: 160 }}
          />
        </Grid>
        <Grid>
          <InputDate
            label="Date to"
            yearsOrder="desc"
            format="DD/MM/YYYY"
            value={dayjs(to)}
            onChange={(date) => handleDateChange("to", date)}
            sx={{ maxWidth: 160 }}
          />
        </Grid>
      </Grid>
    </BoxContainer>
  );
}
