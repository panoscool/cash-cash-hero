import { Container, Typography } from "@mui/material";
import type { Metadata } from "next";
import GroupsList from "@/components/groups/groups-list";

export const metadata: Metadata = {
  title: "Groups",
};

export default function GroupsPage() {
  return (
    <Container>
      <Typography variant="h5" fontWeight="bold">
        Groups
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Select a group to view its transactions and statistics
      </Typography>

      <GroupsList />
    </Container>
  );
}
