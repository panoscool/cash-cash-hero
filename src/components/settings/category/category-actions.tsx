"use client";

import { useQs } from "@/hooks/use-qs";
import { DeleteRounded, EditRounded, MoreVertRounded } from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import { bindMenu, bindTrigger, usePopupState } from "material-ui-popup-state/hooks";
import Link from "next/link";
import { useActions } from "./use-actions";

type Props = {
  categoryId: string;
};

export function CategoryActions({ categoryId }: Props) {
  const { qs } = useQs();
  const { onDeleteCategory } = useActions();
  const popupState = usePopupState({ variant: "popover", popupId: "category-menu-options" });

  return (
    <Box>
      <IconButton
        aria-label="more-actions"
        sx={{ position: "absolute", top: 4, right: 4 }}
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
          href={qs({ form: `category-${categoryId}` })}
          onClick={() => popupState.close()}
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <EditRounded fontSize="small" />
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            popupState.close();
            onDeleteCategory(categoryId);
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
