"use client";

import {
  DeleteRounded,
  EditRounded,
  MoreVertRounded,
  PeopleOutlined,
  RequestPageOutlined,
} from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import {
  bindMenu,
  bindTrigger,
  usePopupState,
} from "material-ui-popup-state/hooks";
import { useAppContext } from "@/context/app-context";
import { useAction } from "@/hooks/use-server-action";
import type { TGroup } from "@/lib/types/group";
import { deleteGroupAction } from "@/server/actions/group";

export type TEntity = "group" | "members" | "settlements" | "budgets";

type Props = {
  group: TGroup;
  setDialogOpen: (dialog: {
    id: string | null;
    entity: TEntity | null;
  }) => void;
};

export function GroupActions({ group, setDialogOpen }: Props) {
  const { user } = useAppContext();
  const [isPending, runAction] = useAction();
  const popupState = usePopupState({
    variant: "popover",
    popupId: "group-menu-options",
  });
  const isShared = group.type === "shared";
  const isOwner = group.user_id === user?.id;
  const groupId = group.id;

  const handleDialogOpen = (entity: TEntity) => {
    popupState.close();
    setDialogOpen({ id: groupId, entity });
  };

  const handleDeleteGroup = () => {
    popupState.close();
    if (
      confirm(
        "Are you sure you want to delete this group and all the associated transactions?",
      )
    ) {
      runAction(deleteGroupAction, [groupId], {
        onSuccess: () => setDialogOpen({ id: null, entity: null }),
      });
    }
  };

  return (
    <Box
      data-tour="group-actions"
      sx={{ display: "flex", flexWrap: "nowrap", justifyContent: "flex-end" }}
    >
      {isShared && (
        <>
          <Tooltip title="Members">
            <IconButton onClick={() => handleDialogOpen("members")}>
              <PeopleOutlined />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settlements">
            <IconButton onClick={() => handleDialogOpen("settlements")}>
              <RequestPageOutlined />
            </IconButton>
          </Tooltip>
        </>
      )}
      {/* <Tooltip title="Budget">
        <IconButton onClick={() => handleDialogOpen("budgets")}>
          <SavingsOutlined />
        </IconButton>
      </Tooltip> */}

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
          onClick={() => handleDialogOpen("group")}
          disabled={!isOwner}
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <EditRounded fontSize="small" />
          Edit
        </MenuItem>
        <MenuItem
          onClick={handleDeleteGroup}
          disabled={!isOwner || isPending}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            color: "error.main",
          }}
        >
          <DeleteRounded fontSize="small" />
          Delete
        </MenuItem>
      </Menu>
    </Box>
  );
}
