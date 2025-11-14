"use client";

import { alpha, styled } from "@mui/material/styles";
import { useCalculatorKeyboard } from "@/hooks/use-calculator-keyboard";
import type { Action } from "@/lib/types/calculator";
import { formatOperand } from "@/lib/utils/format-number";
import { buttonConfig, CalculatorButton } from "./calculator-button";

const CalculatorGrid = styled("div")(({ theme }) => ({
  display: "inline-grid",
  gap: "0.3rem",
  gridTemplateColumns: "repeat(4, 4rem)",
  gridTemplateRows: "minmax(5rem, auto) repeat(5, 3rem)",

  "& > *": {
    boxShadow: `inset 0px 0px 1px 1px ${alpha(theme.palette.common.black, 0.15)}`,
  },

  ...theme.applyStyles("dark", {
    "& > *": {
      boxShadow: `inset 0px 0px 1px 1px ${alpha(theme.palette.common.white, 0.07)}`,
    },
  }),
}));

const Output = styled("div")(({ theme }) => ({
  gridColumn: "1 / -1",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  justifyContent: "space-around",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.black, 0.75),
  padding: "0.75rem",
  wordWrap: "break-word",
  wordBreak: "break-all",
}));

const PreviousOperand = styled("div")(({ theme }) => ({
  color: alpha(theme.palette.common.white, 0.75),
  fontSize: "1.25rem",
}));

const CurrentOperand = styled("div")(({ theme }) => ({
  color: theme.palette.common.white,
  fontSize: "2rem",
}));

type CalculatorViewProps = {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
  dispatch: React.Dispatch<Action>;
};

export const CalculatorView: React.FC<CalculatorViewProps> = (props) => {
  const { currentOperand, previousOperand, operation, dispatch } = props;

  useCalculatorKeyboard(dispatch);

  return (
    <CalculatorGrid>
      <Output>
        <PreviousOperand>
          {formatOperand(previousOperand)} {operation}
        </PreviousOperand>
        <CurrentOperand>{formatOperand(currentOperand)}</CurrentOperand>
      </Output>

      {buttonConfig.map((btn) => (
        <CalculatorButton key={btn.value} {...btn} dispatch={dispatch} />
      ))}
    </CalculatorGrid>
  );
};
