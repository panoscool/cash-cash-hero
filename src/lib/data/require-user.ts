import "server-only";
import { getCurrentUser } from "../auth/current-user";
import { unauthorizedError } from "../utils/errors/type-error";

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError("User not authorized");
  }

  return user;
}
