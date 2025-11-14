"use client";

import MuiButton, { type ButtonProps } from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { type Action, Actions, type ActionType } from "@/lib/types/calculator";

const Button = styled(MuiButton, {
  shouldForwardProp: (prop) => prop !== "span" && prop !== "btn",
})<{ span?: string; btn?: string }>(({ span, btn, theme }) => ({
  ...(span && {
    gridColumn: "span 2",
  }),

  ...(btn === "digit" && {
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.grey[100],
    "&:hover": {
      backgroundColor: theme.palette.grey[200],
    },

    ...theme.applyStyles("dark", {
      color: theme.palette.common.white,
      backgroundColor: theme.palette.grey[800],
      "&:hover": {
        backgroundColor: theme.palette.grey[700],
      },
    }),
  }),
}));

type Props = ButtonProps & {
  dispatch: React.Dispatch<Action>;
  value: string;
  span?: string;
  btn: ActionType;
};

const actionPayloadType = {
  digit: (value: string) => ({
    type: Actions.ADD_DIGIT,
    payload: { digit: value },
  }),
  operation: (value: string) => ({
    type: Actions.OPERATION,
    payload: { operation: value },
  }),
  percent: () => ({ type: Actions.PERCENT }),
  toggle: () => ({ type: Actions.TOGGLE_SIGN }),
  evaluate: () => ({ type: Actions.EVALUATE }),
  delete: () => ({ type: Actions.DELETE_DIGIT }),
  clear: () => ({ type: Actions.CLEAR }),
} satisfies Record<ActionType, (value: string) => Action>;

export const CalculatorButton = ({
  dispatch,
  value,
  btn,
  span,
  ...rest
}: Props) => {
  const handleClick = () => {
    dispatch(actionPayloadType[btn](value));
  };

  return (
    <Button {...rest} span={span} btn={btn} onClick={handleClick}>
      {value}
    </Button>
  );
};

type buttonConfig = {
  value: string;
  btn: ActionType;
  span?: string;
  variant?: "text" | "outlined" | "contained";
  color?: "inherit" | "primary" | "secondary";
  disableElevation?: boolean;
};

export const buttonConfig: buttonConfig[] = [
  { value: "AC", btn: "clear" },
  { value: "DEL", btn: "delete" },
  { value: "%", btn: "percent" },
  { value: "÷", btn: "operation" },
  { value: "1", btn: "digit" },
  { value: "2", btn: "digit" },
  { value: "3", btn: "digit" },
  { value: "*", btn: "operation" },
  { value: "4", btn: "digit" },
  { value: "5", btn: "digit" },
  { value: "6", btn: "digit" },
  { value: "+", btn: "operation" },
  { value: "7", btn: "digit" },
  { value: "8", btn: "digit" },
  { value: "9", btn: "digit" },
  { value: "-", btn: "operation" },
  { value: "+/-", btn: "toggle" },
  { value: "0", btn: "digit" },
  { value: ".", btn: "digit" },
  { value: "=", btn: "evaluate" },
];
