import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getUserById } from "@/server/services/user";
import type { FullUser } from "../types/user";
import { getUserFromSession } from "./core/session/getters-and-setters";

type User = Exclude<
  Awaited<ReturnType<typeof getUserFromSession>>,
  undefined | null
>;

function _getCurrentUser(options?: {
  withFullUser: true;
  withRedirect: true;
}): Promise<FullUser>;
function _getCurrentUser(options?: {
  withFullUser: true;
  withRedirect?: false;
}): Promise<FullUser | null>;
function _getCurrentUser(options?: {
  withFullUser?: false;
  withRedirect: true;
}): Promise<User>;
function _getCurrentUser(options?: {
  withFullUser?: false;
  withRedirect?: false;
}): Promise<User | null>;
async function _getCurrentUser(options?: {
  withFullUser?: boolean;
  withRedirect?: boolean;
}): Promise<FullUser | User | null> {
  const { withFullUser = false, withRedirect = false } = options ?? {};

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
      name: fullUser.name,
      email: fullUser.email,
      picture: fullUser.picture,
      role: fullUser.role,
      needs_pwd: !!fullUser.password,
      created_at: fullUser.created_at.toISOString(),
    };
  }

  return user;
}

export const getCurrentUser = cache(_getCurrentUser);
