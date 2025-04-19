"use client";

import { TGroup } from "@/lib/types/group";
import { ExpandMoreRounded } from "@mui/icons-material";
import { Accordion, AccordionDetails, AccordionSummary, Box, Card, Grid } from "@mui/material";
import dynamic from "next/dynamic";

const PerDay = dynamic(() => import("./per-day"), { ssr: false });
const PerUser = dynamic(() => import("./per-user"), { ssr: false });
const PerType = dynamic(() => import("./per-type"), { ssr: false });
const PerCategory = dynamic(() => import("./per-category"), { ssr: false });

export function Charts({ group }: { group: TGroup }) {
  return (
    <Box mb={1}>
      <Grid container spacing={2} mb={3} component={Card}>
        <Grid size={{ md: 9 }} sx={{ display: { xs: "none", md: "block" } }}>
          <PerDay groupId={group?.id} currency={group?.currency} />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          {group?.type === "personal" ? (
            <PerType groupId={group.id} currency={group?.currency} />
          ) : (
            <PerUser groupId={group?.id} currency={group?.currency} />
          )}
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
          <PerCategory groupId={group?.id} currency={group?.currency} />
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
