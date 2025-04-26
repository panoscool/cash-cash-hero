import { AppError } from "./app-error";
import { unknownError } from "./type-error";
import { z } from "zod";

export function handleError(err: unknown) {
  if (err instanceof z.ZodError) {
    console.error(["VALIDATION_ERROR"], err.errors);

    return {
      error: {
        code: "VALIDATION_ERROR",
        message: err.errors.map((e) => e.message).join(", "),
        status: 400,
      },
      success: false,
    };
  }

  if (err instanceof AppError) {
    console.error(`[ERROR] ${err.code}: ${err.message}\n${err.stack}`);

    return {
      error: {
        code: err.code,
        message: err.message,
        status: err.statusCode,
      },
      success: false,
    };
  }

  console.error("[UNKNOWN_ERROR]", err);
  const fallback = unknownError();
  return {
    error: {
      code: fallback.code,
      message: fallback.message,
      status: fallback.statusCode,
    },
    success: false,
  };
}
