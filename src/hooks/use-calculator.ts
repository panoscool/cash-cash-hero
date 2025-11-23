import { type Reducer, useReducer } from "react";
import { type Action, Actions, type State } from "@/lib/types/calculator";
import { evaluate } from "@/lib/utils/calculations/calculator";

export const initState: State = {
  currentOperand: null,
  previousOperand: null,
  operation: null,
  overwrite: false,
};

export const reducer: Reducer<State, Action> = (state, action) => {
  switch (action.type) {
    case Actions.ADD_DIGIT:
      if (state.overwrite) {
        if (action.payload.digit === ".") {
          return {
            ...state,
            overwrite: false,
            currentOperand: "0.",
          };
        }
        return {
          ...state,
          overwrite: false,
          currentOperand: action.payload.digit,
        };
      }
      if (action.payload.digit === "0" && state.currentOperand === "0") {
        return state;
      }
      if (action.payload.digit === "." && state.currentOperand == null) {
        return { ...state, currentOperand: "0." };
      }
      if (action.payload.digit === "." && state.currentOperand?.includes(".")) {
        return state;
      }
      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${action.payload.digit}`,
      };

    case Actions.OPERATION:
      if (state.currentOperand == null && state.previousOperand == null) {
        return state;
      }
      if (state.currentOperand == null) {
        return {
          ...state,
          operation: action.payload.operation,
        };
      }
      if (state.previousOperand == null) {
        return {
          ...state,
          operation: action.payload.operation,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }
      return {
        ...state,
        operation: action.payload.operation,
        previousOperand: evaluate(state),
        currentOperand: null,
      };

    case Actions.PERCENT: {
      if (state.currentOperand == null) return state;

      const current = parseFloat(state.currentOperand);
      if (isNaN(current)) return state;

      if (state.previousOperand != null && state.operation != null) {
        const previous = parseFloat(state.previousOperand);
        const percentValue = (previous * current) / 100;

        const newState: State = {
          ...state,
          currentOperand: percentValue.toString(),
        };

        return {
          ...newState,
          overwrite: true,
          operation: null,
          previousOperand: null,
          currentOperand: evaluate({
            ...newState,
            previousOperand: state.previousOperand,
            currentOperand: percentValue.toString(),
          }),
        };
      }

      return {
        ...state,
        currentOperand: (current / 100).toString(),
      };
    }

    case Actions.TOGGLE_SIGN: {
      if (state.currentOperand == null) return state;

      const toggled = parseFloat(state.currentOperand) * -1;

      return {
        ...state,
        currentOperand: toggled === 0 ? "0" : toggled.toString(),
      };
    }

    case Actions.EVALUATE:
      if (
        state.operation == null ||
        state.currentOperand == null ||
        state.previousOperand == null
      ) {
        return state;
      }
      return {
        ...state,
        overwrite: true,
        operation: null,
        previousOperand: null,
        currentOperand: evaluate(state),
      };

    case Actions.DELETE_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          overwrite: false,
          currentOperand: null,
        };
      }

      if (state.currentOperand == null) {
        if (state.operation != null) {
          return {
            ...state,
            operation: null,
            currentOperand: state.previousOperand,
            previousOperand: null,
          };
        }

        if (state.previousOperand != null) {
          if (state.previousOperand.length === 1) {
            return { ...state, previousOperand: null };
          }
          const nextPrev = state.previousOperand.slice(0, -1);
          const isValidNumber =
            nextPrev !== "" && !Number.isNaN(parseFloat(nextPrev));
          return { ...state, previousOperand: isValidNumber ? nextPrev : null };
        }
        return state;
      }

      if (state.currentOperand.length === 1) {
        return { ...state, currentOperand: null };
      }
      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1),
      };

    case Actions.CLEAR:
      return {
        ...state,
        currentOperand: null,
        previousOperand: null,
        operation: null,
      };

    default:
      return state;
  }
};

export function useCalculator() {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(
    reducer,
    initState,
  );

  return { currentOperand, previousOperand, operation, dispatch };
}
