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
import { TGroup } from "@/lib/types/group";
import { useAppContext } from "@/context/app-context";

export function GroupActions({ group }: { group: TGroup }) {
  const { qs } = useQs();
  const { user } = useAppContext();
  const { onDeleteGroup } = useActions();
  const popupState = usePopupState({ variant: "popover", popupId: "group-menu-options" });
  const isShared = group.type === "shared";
  const isOwner = group.user_id === user?.id;
  const groupId = group.id;

  return (
    <Box sx={{ display: "flex", flexWrap: "nowrap", justifyContent: "flex-end" }}>
      {isShared && (
        <Box sx={{ whiteSpace: "nowrap" }}>
          <Tooltip title="Members">
            <IconButton component={Link} href={qs({ form: `members-${groupId}` })}>
              <PeopleRounded />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settlements">
            <IconButton component={Link} href={qs({ form: `settlements-${groupId}` })}>
              <RequestPageRounded />
            </IconButton>
          </Tooltip>
        </Box>
      )}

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
          disabled={!isOwner}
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
          disabled={!isOwner}
          sx={{ display: "flex", alignItems: "center", gap: 1, color: "error.main" }}
        >
          <DeleteRounded fontSize="small" />
          Delete
        </MenuItem>
      </Menu>
    </Box>
  );
}
