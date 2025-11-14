"use client";

import { Alert, Typography } from "@mui/material";
import type { GroupMemberSchemaType } from "@/lib/schema/group";
import { validateTotalPercentage } from "@/lib/utils/calculations/validate-percentage";

export function PercentageFeedback({
  members,
}: {
  members: GroupMemberSchemaType[];
}) {
  const { isValid, difference } = validateTotalPercentage(members);

  if (!isValid) {
    return (
      <Alert severity="warning">
        <Typography>
          Total expense split percentage{" "}
          {difference > 0 ? "exceeds" : "is short"} by {difference}%
        </Typography>
      </Alert>
    );
  }

  return null;
}
