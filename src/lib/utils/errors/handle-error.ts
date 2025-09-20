import { z } from "zod";
import { AppError } from "./app-error";
import { conflictError, unknownError } from "./type-error";

function isMongooseError(err: unknown): err is { name: string; code: number } {
  if (typeof err !== "object" || err === null) return false;
  if ("name" in err && err.name !== "MongoServerError") return false;
  if ("code" in err && typeof err.code !== "number") return false;

  return "name" in err && "code" in err;
}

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

  if (isMongooseError(err)) {
    console.error("[MONGOOSE_ERROR]", JSON.stringify(err, null, 2));
    const fallback = conflictError("Duplicate entry is not allowed");

    return {
      type: fallback.type,
      message: fallback.message,
      status: fallback.status,
    };
  }

  console.error("[UNKNOWN_ERROR]", JSON.stringify(err, null, 2));
  const fallback = unknownError();
  return {
    type: fallback.type,
    message: fallback.message,
    status: fallback.status,
  };
}
