export enum Actions {
  ADD_DIGIT = "ADD_DIGIT",
  DELETE_DIGIT = "DELETE_DIGIT",
  OPERATION = "OPERATION",
  EVALUATE = "EVALUATE",
  CLEAR = "CLEAR",
}

export type KeyPress = {
  key: string;
  code: string;
};

export type Action =
  | { type: Actions.ADD_DIGIT; payload: { digit: string } }
  | { type: Actions.OPERATION; payload: { operation: string } }
  | { type: Actions.EVALUATE }
  | { type: Actions.DELETE_DIGIT }
  | { type: Actions.CLEAR };

export type State = {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
  overwrite: boolean;
};

export type Evaluate = {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
};
