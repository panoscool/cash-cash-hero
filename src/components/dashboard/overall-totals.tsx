import { Card, Grid } from "@mui/material";
import { getTotalsPerUserAndGroup } from "@/server/services/dashboard";
import Typography from "@mui/material/Typography";
import { formatCurrency } from "@/lib/utils/format-number";

type Props = {
  currency?: string;
  filters: {
    userId: string;
    groupId: string;
    from: string;
    to: string;
  };
};

function GridItem({ label, value, currency }: { label: string; value: number; currency?: string }) {
  return (
    <Grid size={{ xs: 12, md: 4 }} component={Card} variant="elevation" p={{ xs: 2, md: 4 }}>
      <Typography variant="h5" fontWeight="bold">
        {formatCurrency(value, currency)}
      </Typography>
      <Typography variant="body2">{label}</Typography>
    </Grid>
  );
}

export async function OverallTotals({ filters, currency }: Props) {
  const [data] = await getTotalsPerUserAndGroup(filters.userId, filters.groupId, {
    from: filters.from,
    to: filters.to,
  });

  return (
    <Grid container spacing={{ xs: 1, md: 3 }} mb={4}>
      <GridItem label="Balance" value={data?.incomes > 0 ? data.balance : 0} currency={currency} />

      <GridItem label="Incomes" value={data?.incomes} currency={currency} />

      <GridItem label="Expenses" value={data?.expenses} currency={currency} />
    </Grid>
  );
}
