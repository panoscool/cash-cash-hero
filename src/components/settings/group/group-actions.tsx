"use client";

import { useAppContext } from "@/context/app-context";
import { TGroup } from "@/lib/types/group";
import {
  DeleteRounded,
  EditRounded,
  MoreVertRounded,
  PeopleOutlined,
  RequestPageOutlined,
  SavingsOutlined,
} from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import { bindMenu, bindTrigger, usePopupState } from "material-ui-popup-state/hooks";
import { useActions } from "./use-actions";

export type TEntity = "group" | "members" | "settlements" | "budgets";

type Props = {
  group: TGroup;
  setDialogOpen: (dialog: { id: string | null; entity: TEntity | null }) => void;
};

export function GroupActions({ group, setDialogOpen }: Props) {
  const { user } = useAppContext();
  const { onDeleteGroup } = useActions(() => setDialogOpen({ id: null, entity: null }));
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
        <>
          <Tooltip title="Members">
            <IconButton onClick={() => setDialogOpen({ id: groupId, entity: "members" })}>
              <PeopleOutlined />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settlements">
            <IconButton onClick={() => setDialogOpen({ id: groupId, entity: "settlements" })}>
              <RequestPageOutlined />
            </IconButton>
          </Tooltip>
        </>
      )}
      <Tooltip title="Budget">
        <IconButton onClick={() => setDialogOpen({ id: groupId, entity: "budgets" })}>
          <SavingsOutlined />
        </IconButton>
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
          onClick={() => {
            popupState.close();
            setDialogOpen({ id: groupId, entity: "group" });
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
