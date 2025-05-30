import { getUserById } from "@/server/services/user";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { TUser } from "../types/user";
import { getUserFromSession } from "./core/session/getters-and-setters";

export type FullUser = Omit<TUser, "preferences">;
type User = Exclude<Awaited<ReturnType<typeof getUserFromSession>>, undefined | null>;

function _getCurrentUser(options: { withFullUser: true; withRedirect: true }): Promise<FullUser>;
function _getCurrentUser(options: {
  withFullUser: true;
  withRedirect?: false;
}): Promise<FullUser | null>;
function _getCurrentUser(options: { withFullUser?: false; withRedirect: true }): Promise<User>;
function _getCurrentUser(options?: {
  withFullUser?: false;
  withRedirect?: false;
}): Promise<User | null>;
function _getCurrentUser(options?: {
  withFullUser?: false;
  withRedirect?: boolean;
}): Promise<FullUser | User | null>;
async function _getCurrentUser({ withFullUser = false, withRedirect = false } = {}) {
  const user = await getUserFromSession(await cookies());

  if (user == null) {
    if (withRedirect) {
      return redirect("/sign-in");
    }

    return null;
  }

  if (withFullUser) {
    // Get user from database
    const fullUser = await getUserById(user.id);

    // This should never happen
    if (fullUser == null) throw new Error("User not found in database");

    return {
      id: fullUser._id,
      email: fullUser.email,
      name: fullUser.name,
      picture: fullUser.picture,
    };
  }

  return user;
}

export const getCurrentUser = cache(_getCurrentUser);
