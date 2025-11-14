"use client";

import {
  Button,
  Card,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { Fragment } from "react";
import { Empty } from "@/components/empty";
import { useGroups } from "@/hooks/use-service";

function GroupsList() {
  const { data: groups, isLoading } = useGroups();

  return (
    <Empty
      loading={isLoading}
      hasData={!!groups?.length}
      showIcon={true}
      emptyState={
        <Fragment>
          <Typography>No groups found</Typography>
          <Button
            component={Link}
            href="settings?tab=groups&form=group"
            variant="outlined"
          >
            Create Group
          </Button>
        </Fragment>
      }
    >
      <List component={Card} sx={{ p: 2 }}>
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
  );
}

export default GroupsList;
