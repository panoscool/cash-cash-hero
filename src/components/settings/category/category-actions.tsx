"use client";

import {
  DeleteRounded,
  EditRounded,
  MoreVertRounded,
} from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import {
  bindMenu,
  bindTrigger,
  usePopupState,
} from "material-ui-popup-state/hooks";
import { useAction } from "@/hooks/use-server-action";
import { deleteCategoryAction } from "@/server/actions/category";

type Props = {
  categoryId: string;
  setDialogOpen: (open: { id: string | null; form: string | null }) => void;
};

export function CategoryActions({ categoryId, setDialogOpen }: Props) {
  const [isPending, runAction] = useAction();
  const popupState = usePopupState({
    variant: "popover",
    popupId: "category-menu-options",
  });

  const handleDialogOpen = () => {
    popupState.close();
    setDialogOpen({ id: categoryId, form: "category" });
  };

  const handleDeleteCategory = () => {
    popupState.close();
    if (confirm("Are you sure you want to delete this category?")) {
      runAction(deleteCategoryAction, [categoryId], {
        onSuccess: () => setDialogOpen({ id: null, form: null }),
      });
    }
  };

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
          onClick={handleDialogOpen}
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <EditRounded fontSize="small" />
          Edit
        </MenuItem>
        <MenuItem
          disabled={isPending}
          onClick={handleDeleteCategory}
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
