import { Evaluate } from "@/lib/types/calculator";

export const evaluate = ({ currentOperand, previousOperand, operation }: Evaluate): string => {
  const previous = parseFloat(previousOperand || "0");
  const current = parseFloat(currentOperand || "0");

  if (isNaN(previous) || isNaN(current)) return "";

  let computation = 0;

  switch (operation) {
    case "+":
      computation = previous + current;
      break;
    case "-":
      computation = previous - current;
      break;
    case "*":
      computation = previous * current;
      break;
    case "÷":
      computation = previous / current;
      break;
    default:
      return "0";
  }

  return computation.toString();
};

export const isDigit = (value: string) => {
  return ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."].includes(value);
};

export const isOperator = (value: string) => {
  return ["+", "-", "*", "/"].includes(value);
};

export const isEvaluate = (value: string) => {
  return ["Enter"].includes(value);
};

export const isBackspace = (value: string) => {
  return ["Delete", "Backspace"].includes(value);
};

export const isClear = (value: string) => {
  return ["Escape"].includes(value);
};
