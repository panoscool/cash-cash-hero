"use client";

import { DeleteRounded, EditRounded, MoreVertRounded } from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import { bindMenu, bindTrigger, usePopupState } from "material-ui-popup-state/hooks";
import { useActions } from "./use-actions";

type Props = {
  categoryId: string;
  setDialogOpen: (open: { id: string | null; form: string | null }) => void;
};

export function CategoryActions({ categoryId, setDialogOpen }: Props) {
  const { onDeleteCategory } = useActions(() => setDialogOpen({ id: null, form: null }));
  const popupState = usePopupState({ variant: "popover", popupId: "category-menu-options" });

  return (
    <Box>
      <IconButton
        data-tour="category-actions"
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
          onClick={() => {
            popupState.close();
            setDialogOpen({ id: categoryId, form: "category" });
          }}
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
