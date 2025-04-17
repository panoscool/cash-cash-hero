import AmountAndCount from "@/components/dashboard/charts/amount-totals";
import AverageCount from "@/components/dashboard/charts/average-totals";
import CategoryTotals from "@/components/dashboard/charts/categories-totals";
import MultiGroup from "@/components/dashboard/charts/multi-group";
import UserTotals from "@/components/dashboard/charts/user-totals";
import { Filters } from "@/components/dashboard/filters";
import { OverallTotals } from "@/components/dashboard/overall-totals";
import { Empty } from "@/components/empty";
import { getCurrentUser } from "@/lib/auth/current-user";
import { TPeriod } from "@/lib/types/common";
import { DEFAULT_FROM, DEFAULT_PERIOD, DEFAULT_TO } from "@/lib/utils/date";
import { mapGroupForResponse } from "@/lib/utils/mappers/group";
import { getGroups } from "@/server/services/group";
import { Card, Container, Grid } from "@mui/material";

type Props = {
  searchParams: Promise<{
    from: string;
    to: string;
    period: string;
    group_id: string;
  }>;
};

export default async function DashboardPage(props: Props) {
  const searchParams = await props.searchParams;
  const user = await getCurrentUser();

  if (!user) {
    return <Empty loading={false} hasData={false} message="User not found" />;
  }

  const groups = await getGroups(user.id!);

  const { from, to, period, group_id } = searchParams;

  const values = {
    groupId: group_id || groups[0]?.id || "",
    from: from || DEFAULT_FROM,
    to: to || DEFAULT_TO,
    period: (period || DEFAULT_PERIOD) as TPeriod,
  };

  const foundGroup = groups.find((group) => group.id === values.groupId);
  const isSharedGroup = foundGroup?.type === "shared";

  return (
    <Container maxWidth="xl">
      <Filters groups={groups.map(mapGroupForResponse)} />

      <OverallTotals
        filters={{ userId: user.id, groupId: values.groupId, from: values.from, to: values.to }}
        currency={foundGroup?.currency}
      />

      <MultiGroup
        filters={{ userId: user.id, from: values.from, to: values.to, period: values.period }}
        currency={foundGroup?.currency}
      />
      <AmountAndCount filters={values} />
      <AverageCount filters={values} currency={foundGroup?.currency} />
      <Grid container spacing={2} component={Card} p={2}>
        {isSharedGroup ? (
          <>
            <Grid size={{ xs: 12, md: 9 }}>
              <UserTotals filters={values} currency={foundGroup?.currency} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <CategoryTotals filters={values} currency={foundGroup?.currency} />
            </Grid>
          </>
        ) : (
          <Grid size={{ xs: 12 }}>
            <CategoryTotals filters={values} currency={foundGroup?.currency} />
          </Grid>
        )}
      </Grid>
    </Container>
  );
}
