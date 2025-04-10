import { AppError } from "./app-error";

export function notFoundError(message = "Resource not found") {
  return new AppError("NOT_FOUND", message, 404);
}

export function badRequestError(message = "Bad request") {
  return new AppError("BAD_REQUEST", message, 400);
}

export function unauthorizedError(message = "Unauthorized") {
  return new AppError("UNAUTHORIZED", message, 401);
}

export function unknownError(message = "Something went wrong") {
  return new AppError("UNKNOWN_ERROR", message, 500);
}

export function forbiddenError(message = "Forbidden") {
  return new AppError("FORBIDDEN", message, 403);
}

export function conflictError(message = "Conflict") {
  return new AppError("CONFLICT", message, 409);
}
