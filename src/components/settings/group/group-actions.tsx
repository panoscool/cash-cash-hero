"use client";

import { useAppContext } from "@/context/app-context";
import { TGroup } from "@/lib/types/group";
import {
  DeleteRounded,
  EditRounded,
  MoreVertRounded,
  PeopleRounded,
  RequestPageRounded,
} from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import { bindMenu, bindTrigger, usePopupState } from "material-ui-popup-state/hooks";
import { useActions } from "./use-actions";

type Props = {
  group: TGroup;
  setDialogOpen: (dialog: { id: string | null; form: string | null }) => void;
};

export function GroupActions({ group, setDialogOpen }: Props) {
  const { user } = useAppContext();
  const { onDeleteGroup } = useActions(() => setDialogOpen({ id: null, form: null }));
  const popupState = usePopupState({ variant: "popover", popupId: "group-menu-options" });
  const isShared = group.type === "shared";
  const isOwner = group.user_id === user?.id;
  const groupId = group.id;

  return (
    <Box
      data-tour="group-actions"
      sx={{ display: "flex", flexWrap: "nowrap", justifyContent: "flex-end" }}
    >
      {isShared && (
        <Box sx={{ whiteSpace: "nowrap" }}>
          <Tooltip title="Members">
            <IconButton onClick={() => setDialogOpen({ id: groupId, form: "members" })}>
              <PeopleRounded />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settlements">
            <IconButton onClick={() => setDialogOpen({ id: groupId, form: "settlements" })}>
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
          onClick={() => {
            popupState.close();
            setDialogOpen({ id: groupId, form: "group" });
          }}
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
