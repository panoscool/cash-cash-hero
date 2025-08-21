import { AppError } from "./app-error";
import { unknownError } from "./type-error";
import { z } from "zod";

export function handleError(err: unknown) {
  if (err instanceof z.ZodError) {
    console.error(["VALIDATION_ERROR"], err.message, err.issues);

    return {
      type: "VALIDATION_ERROR",
      message: err.issues.map((issue) => issue.message).join(", "),
      status: 400,
    };
  }

  if (err instanceof AppError) {
    console.error(`[ERROR] ${err.type}: ${err.message}\n${err.stack}`);

    return {
      type: err.type,
      message: err.message,
      status: err.status,
    };
  }

  console.error("[UNKNOWN_ERROR]", err);
  const fallback = unknownError();
  return {
    type: fallback.type,
    message: fallback.message,
    status: fallback.status,
  };
}
