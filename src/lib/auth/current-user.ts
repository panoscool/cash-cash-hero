import { getUserById } from "@/server/services/user";
import { cookies } from "next/headers";
import { cache } from "react";
import { getUserFromSession } from "./core/session";

type User = Exclude<Awaited<ReturnType<typeof getUserFromSession>>, undefined | null>;
export type FullUser = Exclude<Awaited<ReturnType<typeof getUserById>>, undefined | null>;

function _getCurrentUser(options: { withFullUser: true }): Promise<FullUser>;
function _getCurrentUser(options: { withFullUser: true }): Promise<FullUser | null>;
function _getCurrentUser(options: { withFullUser?: false }): Promise<User>;
function _getCurrentUser(options?: { withFullUser?: false }): Promise<User | null>;
async function _getCurrentUser({ withFullUser = false } = {}) {
  const user = await getUserFromSession(await cookies());

  if (user == null) return null;

  if (withFullUser) {
    // Get user from database
    const fullUser = await getUserById(user.id);

    // This should never happen
    if (fullUser == null) throw new Error("User not found in database");
    return fullUser;
  }

  return user;
}

export const getCurrentUser = cache(_getCurrentUser);
