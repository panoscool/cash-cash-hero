"use client";

import { Empty } from "@/components/empty";
import { useGroups } from "@/hooks/use-service";
import {
  Button,
  Container,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { Fragment } from "react";

export default function GroupsPage() {
  const { data: groups, isLoading } = useGroups();

  return (
    <Container sx={{ pt: 2 }}>
      <Typography variant="h5" fontWeight="bold">
        Groups
      </Typography>
      <Typography variant="body1">
        Select a group to view its transactions and statistics
      </Typography>

      <Divider sx={{ py: 2 }} />

      <Empty
        loading={isLoading}
        hasData={!!groups?.length}
        showIcon={true}
        emptyState={
          <Fragment>
            <Typography>No groups found</Typography>
            <Button component={Link} href="settings?tab=groups&form=group" variant="outlined">
              Create Group
            </Button>
          </Fragment>
        }
      >
        <List component="div">
          {groups?.map((group) => (
            <ListItemButton
              key={group.id}
              component={Link}
              href={`/groups/${group.id}`}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <ListItemText primary={group.name} secondary={group.description} />
              <span>{group.currency}</span>
            </ListItemButton>
          ))}
        </List>
      </Empty>
    </Container>
  );
}
