"use client";

import { Action, Actions } from "@/lib/types/calculator";
import Button from "@mui/material/Button";

type OperationButtonProps = {
  dispatch: React.Dispatch<Action>;
  operation: string;
};

export const OperationButton: React.FC<OperationButtonProps> = ({ dispatch, operation }) => {
  const handleClick = () => {
    dispatch({ type: Actions.OPERATION, payload: { operation } });
  };

  return (
    <Button color="inherit" onClick={handleClick}>
      {operation}
    </Button>
  );
};
