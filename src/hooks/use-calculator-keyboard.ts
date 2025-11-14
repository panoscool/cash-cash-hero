import { type Dispatch, useEffect } from "react";
import { type Action, Actions } from "@/lib/types/calculator";

// ---- Type helpers ----
type ModKey = "Shift" | "Ctrl" | "Alt" | "Meta";

type KeyBinding = {
  key: string;
  modifiers?: ModKey[];
  action: Action | ((key: string) => Action);
};

const staticAction = <T extends Action>(action: T) => action;

// ---- Action creators for dynamic keys ----
const createDigitAction = (digit: string): Action => ({
  type: Actions.ADD_DIGIT,
  payload: { digit },
});

const createOperationAction = (op: string): Action => ({
  type: Actions.OPERATION,
  payload: { operation: op },
});

// ---- Key binding list ----
const keyBindings: KeyBinding[] = [
  { key: "%", action: staticAction({ type: Actions.PERCENT }) },
  { key: "F9", action: staticAction({ type: Actions.TOGGLE_SIGN }) },
  { key: "Enter", action: staticAction({ type: Actions.EVALUATE }) },
  { key: "Backspace", action: staticAction({ type: Actions.DELETE_DIGIT }) },
  { key: "Delete", action: staticAction({ type: Actions.DELETE_DIGIT }) },
  { key: "Escape", action: staticAction({ type: Actions.CLEAR }) },

  // Modifier combo: Ctrl + Backspace → CLEAR
  {
    key: "Backspace",
    modifiers: ["Ctrl"],
    action: staticAction({ type: Actions.CLEAR }),
  },

  // Digits & decimal
  ...["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."].map((digit) => ({
    key: digit,
    action: createDigitAction,
  })),

  // Operators
  ...["+", "-", "*", "/", "÷"].map((op) => ({
    key: op,
    action: createOperationAction,
  })),
];

// ---- Modifier match helper ----
const matchModifiers = (e: KeyboardEvent, modifiers?: ModKey[]) => {
  if (!modifiers || modifiers.length === 0) return true;

  const pressed = {
    Shift: e.shiftKey,
    Ctrl: e.ctrlKey,
    Alt: e.altKey,
    Meta: e.metaKey,
  };

  return (
    modifiers.every((mod) => pressed[mod]) &&
    Object.keys(pressed).every(
      (mod) => modifiers.includes(mod as ModKey) || !pressed[mod as ModKey],
    )
  );
};

export const useCalculatorKeyboard = (dispatch: Dispatch<Action>) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      for (const binding of keyBindings) {
        if (binding.key === e.key && matchModifiers(e, binding.modifiers)) {
          const action =
            typeof binding.action === "function"
              ? binding.action(e.key)
              : binding.action;

          dispatch(action);
          e.preventDefault(); // prevent browser shortcuts like Backspace nav
          break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch]);
};
