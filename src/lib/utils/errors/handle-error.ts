import { AppError } from "./app-error";
import { unknownError } from "./type-error";

export function handleError(err: unknown) {
  if (err instanceof AppError) {
    console.error(`[AppError] ${err.code}: ${err.message}\n${err.stack}`);

    return {
      error: {
        code: err.code,
        message: err.message,
        status: err.statusCode,
      },
      success: false,
    };
  }

  console.error("[UnknownError]", err);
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
