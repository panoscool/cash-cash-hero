"use client";

import { Container, Skeleton } from "@mui/material";
import { Suspense } from "react";
// import { Budget } from "@/components/dashboard/budget";
import AmountAndCount from "@/components/dashboard/charts/amount-totals";
import AverageCount from "@/components/dashboard/charts/average-totals";
import CategoryTotals from "@/components/dashboard/charts/categories-totals";
import MultiGroup from "@/components/dashboard/charts/multi-group";
import UserTotals from "@/components/dashboard/charts/user-totals";
import { Filters } from "@/components/dashboard/filters";
import { OverallTotals } from "@/components/dashboard/overall-totals";
import Loading from "@/components/loading";
import { useQS } from "@/hooks/use-qs";
import { useGroups } from "@/hooks/use-service";
import { getFiltersWithDefaults } from "@/lib/utils/filters";

export default function DashboardPage() {
  const { query } = useQS<Record<string, string>>();
  const { data: groups = [], isLoading } = useGroups();

  const { from, to, group_id, period } = query;

  const defaultGroup = groups?.[0];

  const filters = getFiltersWithDefaults({
    group_id: group_id || defaultGroup?.id,
    from: from,
    to: to,
    period,
  });

  const foundGroup =
    groups?.find((group) => group.id === filters.group_id) || defaultGroup;
  const isSharedGroup = foundGroup?.type === "shared";

  if (isLoading) {
    return <Loading withBackdrop loading={isLoading} title="Loading..." />;
  }

  return (
    <Container>
      <Filters groups={groups} />

      <Suspense
        fallback={
          <Skeleton
            variant="rounded"
            width="100%"
            height={200}
            sx={{ mb: 2 }}
          />
        }
      >
        <OverallTotals group={foundGroup} filters={filters} />
      </Suspense>

      {/* <Suspense fallback={<Skeleton variant="rounded" width="100%" height={200} sx={{ mb: 2 }} />}>
        <Budget group={foundGroup} filters={filters} />
      </Suspense> */}

      <Suspense
        fallback={
          <Skeleton
            variant="rounded"
            width="100%"
            height={200}
            sx={{ mb: 2 }}
          />
        }
      >
        <MultiGroup group={foundGroup} filters={filters} />
      </Suspense>

      <Suspense
        fallback={
          <Skeleton
            variant="rounded"
            width="100%"
            height={200}
            sx={{ mb: 2 }}
          />
        }
      >
        <AmountAndCount group={foundGroup} filters={filters} />
      </Suspense>

      <Suspense
        fallback={
          <Skeleton
            variant="rounded"
            width="100%"
            height={200}
            sx={{ mb: 2 }}
          />
        }
      >
        <AverageCount group={foundGroup} filters={filters} />
      </Suspense>

      <Suspense
        fallback={
          <Skeleton
            variant="rounded"
            width="100%"
            height={200}
            sx={{ mb: 2 }}
          />
        }
      >
        <CategoryTotals group={foundGroup} filters={filters} />
      </Suspense>

      {isSharedGroup && (
        <Suspense
          fallback={
            <Skeleton
              variant="rounded"
              width="100%"
              height={350}
              sx={{ mb: 2 }}
            />
          }
        >
          <UserTotals group={foundGroup} filters={filters} />
        </Suspense>
      )}
    </Container>
  );
}
