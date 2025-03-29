"use client";

import { EGroupType, TGroup } from "@/lib/types/group";
import { Divider, List, ListItem, ListItemButton, ListItemText, Typography } from "@mui/material";
import Link from "next/link";
import { Fragment } from "react";
import { MenuOptions } from "./menu-options";
import { EDialogs } from "@/lib/types/common";

export function Groups({ groups }: { groups: TGroup[] }) {
  return (
    <List>
      {groups?.map((group, index, self) => (
        <Fragment key={group.id}>
          <ListItem
            disableGutters
            component={Link}
            href={`?${EDialogs.Group}=${group.id}`}
            sx={{ textDecoration: "inherit", color: "inherit" }}
            secondaryAction={
              <MenuOptions groupId={group.id} disabled={group.type === EGroupType.Personal} />
            }
          >
            <ListItemButton>
              <ListItemText
                color="text.primary"
                primary={group.name}
                secondary={
                  <Typography variant="caption">members: {group.members?.length}</Typography>
                }
              />
            </ListItemButton>
          </ListItem>
          {index < self.length - 1 && <Divider />}
        </Fragment>
      ))}
    </List>
  );
}
