"use client";

import { useQs } from "@/hooks/use-qs";
import {
  DeleteRounded,
  EditRounded,
  MoreVertRounded,
  PeopleRounded,
  RequestPageRounded,
} from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import { bindMenu, bindTrigger, usePopupState } from "material-ui-popup-state/hooks";
import Link from "next/link";
import { useActions } from "./use-actions";

export function GroupActions({ groupId }: { groupId: string }) {
  const { qs } = useQs();
  const { onDeleteGroup } = useActions();
  const popupState = usePopupState({ variant: "popover", popupId: "group-menu-options" });

  return (
    <Box sx={{ display: "flex", flexWrap: "nowrap" }}>
      <Tooltip title="Members">
        <IconButton component={Link} href={qs({ form: `members-${groupId}` })}>
          <PeopleRounded />
        </IconButton>
      </Tooltip>
      <Tooltip title="Settlements">
        <span>
          <IconButton component={Link} href={qs({ form: `settlements-${groupId}` })}>
            <RequestPageRounded />
          </IconButton>
        </span>
      </Tooltip>

      <IconButton
        edge="end"
        aria-label="more-actions"
        {...bindTrigger(popupState)}
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          e.preventDefault();
          bindTrigger(popupState).onClick(e);
        }}
      >
        <MoreVertRounded />
      </IconButton>
      <Menu
        {...bindMenu(popupState)}
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          e.preventDefault();
        }}
      >
        <MenuItem
          component={Link}
          href={qs({ form: `group-${groupId}` })}
          onClick={() => popupState.close()}
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <EditRounded fontSize="small" />
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            popupState.close();
            onDeleteGroup(groupId);
          }}
          sx={{ display: "flex", alignItems: "center", gap: 1, color: "error.main" }}
        >
          <DeleteRounded fontSize="small" />
          Delete
        </MenuItem>
      </Menu>
    </Box>
  );
}
