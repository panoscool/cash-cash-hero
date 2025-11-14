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
import { deleteBudgetAction } from "@/server/actions/budget";

type Props = {
  budgetId: string;
  onOpenEdit: () => void;
};

export function BudgetActions({ budgetId, onOpenEdit }: Props) {
  const [isPending, runAction] = useAction();
  const popupState = usePopupState({
    variant: "popover",
    popupId: "budget-menu-options",
  });

  const handleAction = (action: "edit" | "delete") => {
    popupState.close();
    switch (action) {
      case "edit":
        onOpenEdit();
        break;
      case "delete":
        if (confirm("Are you sure you want to delete this budget?")) {
          runAction(deleteBudgetAction, [budgetId], {
            refreshKeys: ["budgets"],
          });
        }
        break;
      default:
        break;
    }
  };

  return (
    <Box
      data-tour="budget-actions"
      sx={{ display: "flex", flexWrap: "nowrap", justifyContent: "flex-end" }}
    >
      <IconButton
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
          onClick={() => handleAction("edit")}
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <EditRounded fontSize="small" />
          Edit
        </MenuItem>
        <MenuItem
          disabled={isPending}
          onClick={() => handleAction("delete")}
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
