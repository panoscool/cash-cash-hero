import type { Evaluate } from "@/lib/types/calculator";

export const evaluate = ({
  currentOperand,
  previousOperand,
  operation,
}: Evaluate): string => {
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
