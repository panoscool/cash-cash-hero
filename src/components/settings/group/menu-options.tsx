"use client";

import { EDialogs } from "@/lib/types/common";
import { MoreVertRounded } from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import { bindMenu, bindTrigger, usePopupState } from "material-ui-popup-state/hooks";
import Link from "next/link";

export function MenuOptions({ groupId, disabled }: { groupId: string; disabled: boolean }) {
  const popupState = usePopupState({ variant: "popover", popupId: "group-menu-options" });

  return (
    <Box>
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
        MenuListProps={{
          "aria-labelledby": "more-actions",
        }}
      >
        <MenuItem component={Link} href={`?${EDialogs.Member}=${groupId}`}>
          Members
        </MenuItem>
        <MenuItem component={Link} href={`?${EDialogs.Settlement}=${groupId}`} disabled={disabled}>
          Settlements
        </MenuItem>
      </Menu>
    </Box>
  );
}
