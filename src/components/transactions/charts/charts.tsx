"use client";

import { ExpandMoreRounded } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  Grid,
  Skeleton,
} from "@mui/material";
import { Suspense } from "react";
import type { TGroup } from "@/lib/types/group";
import PerCategory from "./per-category";
import PerDay from "./per-day";
import PerType from "./per-type";
import PerUser from "./per-user";

export function Charts({ group }: { group: TGroup }) {
  const isGroupShared = group?.type === "shared";

  return (
    <Box mb={1}>
      <Grid container spacing={2} mb={3} component={Card}>
        <Grid size={{ md: 9 }} sx={{ display: { xs: "none", md: "block" } }}>
          <Suspense
            fallback={<Skeleton variant="rounded" width="100%" height={240} />}
          >
            <PerDay group={group} />
          </Suspense>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Suspense
            fallback={<Skeleton variant="rounded" width="100%" height={240} />}
          >
            {isGroupShared ? (
              <PerUser group={group} />
            ) : (
              <PerType group={group} />
            )}
          </Suspense>
        </Grid>
      </Grid>

      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreRounded />}
          aria-controls="panel1-categories-content"
          id="panel1-categories-header"
        >
          Categories
        </AccordionSummary>
        <AccordionDetails>
          <Suspense
            fallback={<Skeleton variant="rounded" width="100%" height={240} />}
          >
            <PerCategory group={group} />
          </Suspense>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
