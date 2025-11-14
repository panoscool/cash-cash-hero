"use client";

import { DialogTitle } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import { useCalculator } from "@/hooks/use-calculator";
import { Actions } from "@/lib/types/calculator";
import { CloseDialog } from "../form-dialog";
import { CalculatorView } from "./calculator-view";

type CalculatorDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: (currentOperand: string | null) => void;
};

export const CalculatorDialog: React.FC<CalculatorDialogProps> = ({
  open,
  onClose,
  onConfirm,
}) => {
  const { currentOperand, previousOperand, operation, dispatch } =
    useCalculator();

  const handleConfirm = () => {
    onConfirm(currentOperand);
    dispatch({ type: Actions.CLEAR });
    onClose();
  };

  return (
    <Dialog open={open}>
      <CloseDialog onClose={onClose} />
      <DialogTitle>Calculator</DialogTitle>
      <Box
        sx={{ display: "flex", flexDirection: "column", gap: 3, px: 2, pb: 3 }}
      >
        <CalculatorView
          currentOperand={currentOperand}
          previousOperand={previousOperand}
          operation={operation}
          dispatch={dispatch}
        />
        <Button variant="contained" onClick={handleConfirm}>
          Apply
        </Button>
      </Box>
    </Dialog>
  );
};
