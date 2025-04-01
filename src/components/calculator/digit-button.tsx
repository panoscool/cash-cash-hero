"use client";

import { Action, Actions } from "@/lib/types/calculator";
import Button from "@mui/material/Button";

type DigitButtonProps = {
  dispatch: React.Dispatch<Action>;
  digit: string;
};

export const DigitButton: React.FC<DigitButtonProps> = ({ dispatch, digit }) => {
  const handleClick = () => {
    dispatch({ type: Actions.ADD_DIGIT, payload: { digit } });
  };

  return (
    <Button color="inherit" onClick={handleClick}>
      {digit}
    </Button>
  );
};
